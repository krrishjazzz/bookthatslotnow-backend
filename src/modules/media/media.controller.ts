import { Response } from "express";
import { AuthRequest } from "../../middlewares/auth.middleware";
import * as MediaService from "./media.service";

export const uploadMedia = async (
  req: AuthRequest,
  res: Response
) => {
  try {
    const { facilityId } = req.params;
    const files = req.files as Express.Multer.File[];

    const result = await MediaService.uploadFacilityMedia(
      req.user.userId,
      facilityId as string,
      files
    );

    res.status(201).json(result);
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};
