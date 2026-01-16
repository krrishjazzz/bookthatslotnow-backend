import { Router } from "express";
import { authenticate } from "../../middlewares/auth.middleware";
import { authorize } from "../../middlewares/role.middleware";
import * as SlotController from "./slot.controller";

const router = Router();

// Generate slots (owner)
router.post(
  "/generate",
  authenticate,
  authorize(["OWNER"]),
  SlotController.generateSlots
);

// Get available slots (public)
router.get("/", SlotController.getSlots);

// Block slot (owner)
router.patch(
  "/block",
  authenticate,
  authorize(["OWNER"]),
  SlotController.blockSlot
);

export default router;
