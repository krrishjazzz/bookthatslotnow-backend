import { Router } from "express";
import { authenticate } from "../../middlewares/auth.middleware";
import * as BookingController from "./booking.controller";

const router = Router();

router.post(
  "/",
  authenticate,
  BookingController.createBooking
);

router.post(
  "/confirm/:id",
  BookingController.confirmBooking
);

router.post(
  "/cancel/:id",
  authenticate,
  BookingController.cancelBooking
);

export default router;
