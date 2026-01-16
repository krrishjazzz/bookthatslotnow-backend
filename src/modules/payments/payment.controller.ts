import { Response } from "express";
import { AuthRequest } from "../../middlewares/auth.middleware";
import * as PaymentService from "./payment.service";

export const createPaymentOrder = async (
  req: AuthRequest,
  res: Response
) => {
  try {
    const { bookingId } = req.body;

    const order = await PaymentService.createRazorpayOrder(
      bookingId
    );

    res.json(order);
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};
