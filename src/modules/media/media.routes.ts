import { Router } from "express";
import { authenticate } from "../../middlewares/auth.middleware";
import { authorize } from "../../middlewares/role.middleware";
import { upload } from "../../utils/multer";
import * as MediaController from "./media.controller";

const router = Router();

router.post(
  "/facility/:facilityId",
  authenticate,
  authorize(["OWNER"]),
  upload.array("media", 11),
  MediaController.uploadMedia
);

export default router;
