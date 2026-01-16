import prisma from "../../config/prisma";
import razorpay from "../../config/razorpay";

export const createRazorpayOrder = async (bookingId: string) => {
  const booking = await prisma.booking.findUnique({
    where: { id: bookingId }
  });

  if (!booking) throw new Error("Booking not found");

  if (booking.paymentStatus !== "PENDING") {
    throw new Error("Payment already processed");
  }

  const order = await razorpay.orders.create({
    amount: booking.finalAmount * 100, // in paise
    currency: "INR",
    receipt: booking.bookingRef
  });

  await prisma.booking.update({
    where: { id: bookingId },
    data: {
      razorpayOrderId: order.id
    }
  });

  return order;
};
