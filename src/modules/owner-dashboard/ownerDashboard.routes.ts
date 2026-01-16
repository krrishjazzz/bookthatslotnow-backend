import { Router } from "express";
import { authenticate } from "../../middlewares/auth.middleware";
import { authorize } from "../../middlewares/role.middleware";
import * as OwnerDashboardController from "./ownerDashboard.controller";

const router = Router();

router.get(
  "/facilities",
  authenticate,
  authorize(["OWNER"]),
  OwnerDashboardController.myFacilities
);

router.get(
  "/bookings",
  authenticate,
  authorize(["OWNER"]),
  OwnerDashboardController.myBookings
);

router.get(
  "/bookings/:id",
  authenticate,
  authorize(["OWNER"]),
  OwnerDashboardController.bookingDetail
);

router.get(
  "/calendar",
  authenticate,
  authorize(["OWNER"]),
  OwnerDashboardController.calendar
);

router.get(
  "/revenue",
  authenticate,
  authorize(["OWNER"]),
  OwnerDashboardController.revenue
);

router.post(
  "/reviews/:reviewId/respond",
  authenticate,
  authorize(["OWNER"]),
  OwnerDashboardController.reviewResponse
);

export default router;
