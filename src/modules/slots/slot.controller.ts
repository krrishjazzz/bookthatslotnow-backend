import { Response } from "express";
import { AuthRequest } from "../../middlewares/auth.middleware";
import * as SlotService from "./slot.service";

export const generateSlots = async (req: AuthRequest, res: Response) => {
  try {
    const { facilityId, date } = req.body;

    const slots = await SlotService.generateSlotsForDate(
      facilityId,
      new Date(date)
    );

    res.json(slots);
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};

export const getSlots = async (req: any, res: Response) => {
  const { facilityId, date } = req.query;

  const slots = await SlotService.getAvailableSlots(
    facilityId,
    new Date(date)
  );

  res.json(slots);
};

export const blockSlot = async (req: AuthRequest, res: Response) => {
  try {
    const { slotId } = req.body;

    const slot = await SlotService.blockSlot(
      req.user.userId,
      slotId
    );

    res.json(slot);
  } catch (error: any) {
    res.status(403).json({ message: error.message });
  }
};
