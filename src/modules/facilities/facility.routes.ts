import { Router } from "express";
import { authenticate } from "../../middlewares/auth.middleware";
import { authorize } from "../../middlewares/role.middleware";
import * as FacilityController from "./facility.controller";

const router = Router();

// Owner routes
router.post(
  "/",
  authenticate,
  authorize(["OWNER"]),
  FacilityController.createFacility
);

router.get(
  "/my",
  authenticate,
  authorize(["OWNER"]),
  FacilityController.getMyFacilities
);

router.patch(
  "/toggle",
  authenticate,
  authorize(["OWNER"]),
  FacilityController.toggleFacility
);

// Public routes
router.get("/", FacilityController.listFacilities);

export default router;
