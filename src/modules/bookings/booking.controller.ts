import { Response } from "express";
import { AuthRequest } from "../../middlewares/auth.middleware";
import * as BookingService from "./booking.service";

export const createBooking = async (
  req: AuthRequest,
  res: Response
) => {
  try {
    const { facilityId, slotIds } = req.body;

    const booking = await BookingService.createBooking(
      req.user.userId,
      facilityId,
      slotIds
    );

    res.status(201).json(booking);
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};

export const confirmBooking = async (req: any, res: Response) => {
  try {
    await BookingService.confirmBooking(req.params.id);
    res.json({ message: "Booking confirmed" });
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};

export const cancelBooking = async (
  req: AuthRequest,
  res: Response
) => {
  try {
    await BookingService.cancelBooking(
      req.user.userId,
      Array.isArray(req.params.id) ? req.params.id[0] : req.params.id
    );
    res.json({ message: "Booking cancelled" });
  } catch (error: any) {
    res.status(403).json({ message: error.message });
  }
};
