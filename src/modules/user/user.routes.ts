import { Router } from "express";
import { authenticate } from "../../middlewares/auth.middleware";
import * as UserController from "./user.controller";

const router = Router();

router.get("/bookings", authenticate, UserController.myBookings);
router.get("/bookings/:id", authenticate, UserController.bookingDetail);

router.get("/wallet", authenticate, UserController.walletInfo);

router.post("/favorites", authenticate, UserController.addFavorite);
router.delete(
  "/favorites/:facilityId",
  authenticate,
  UserController.removeFavorite
);
router.get("/favorites", authenticate, UserController.favorites);

router.get("/notifications", authenticate, UserController.notifications);
router.patch(
  "/notifications/:id/read",
  authenticate,
  UserController.markRead
);

export default router;
