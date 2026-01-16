import { Response } from "express";
import { AuthRequest } from "../../middlewares/auth.middleware";
import * as OwnerService from "./owner.service";

export const applyForOwner = async (
  req: AuthRequest,
  res: Response
) => {
  try {
    const owner = await OwnerService.createOwnerProfile(
      req.user.userId,
      req.body
    );
    res.status(201).json({
      message: "Owner profile created. Await verification.",
      owner
    });
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};

export const getMyOwnerProfile = async (
  req: AuthRequest,
  res: Response
) => {
  try {
    const owner = await OwnerService.getOwnerProfile(req.user.userId);
    res.json(owner);
  } catch (error: any) {
    res.status(404).json({ message: error.message });
  }
};
