import { Router } from "express";
import { authenticate } from "../../middlewares/auth.middleware";
import { authorize } from "../../middlewares/role.middleware";
import * as OwnerController from "./owner.controller";

const router = Router();

// Apply to become owner
router.post(
  "/apply",
  authenticate,
  authorize(["USER"]),
  OwnerController.applyForOwner
);

// Get own owner profile
router.get(
  "/me",
  authenticate,
  authorize(["OWNER"]),
  OwnerController.getMyOwnerProfile
);

export default router;
