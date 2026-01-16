import { Request, Response } from "express";
import crypto from "crypto";
import prisma from "../../config/prisma";
import { confirmBooking } from "../bookings/booking.service";

export const razorpayWebhook = async (
  req: Request,
  res: Response
) => {
  const secret = process.env.RAZORPAY_WEBHOOK_SECRET as string;
  const body = JSON.stringify(req.body);

  const expectedSignature = crypto
    .createHmac("sha256", secret)
    .update(body)
    .digest("hex");

  const receivedSignature =
    req.headers["x-razorpay-signature"];

  if (expectedSignature !== receivedSignature) {
    return res.status(400).json({ message: "Invalid signature" });
  }

  const event = req.body.event;
  const payload = req.body.payload.payment.entity;

  if (event === "payment.captured") {
    const booking = await prisma.booking.findFirst({
      where: {
        razorpayOrderId: payload.order_id
      }
    });

    if (booking) {
      await prisma.payment.create({
        data: {
          bookingId: booking.id,
          userId: booking.userId,
          amount: payload.amount / 100,
          paymentMethod: payload.method,
          razorpayPaymentId: payload.id,
          razorpaySignature: receivedSignature as string,
          transactionStatus: "PAID"
        }
      });

      await confirmBooking(booking.id);
    }
  }

  if (event === "payment.failed") {
    await prisma.booking.updateMany({
      where: {
        razorpayOrderId: payload.order_id
      },
      data: {
        paymentStatus: "FAILED",
        bookingStatus: "CANCELLED"
      }
    });
  }

  res.json({ status: "ok" });
};
