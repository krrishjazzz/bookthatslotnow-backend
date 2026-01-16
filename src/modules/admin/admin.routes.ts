import { Router } from "express";
import { authenticate } from "../../middlewares/auth.middleware";
import { authorize } from "../../middlewares/role.middleware";
import * as AdminController from "./admin.controller";

const router = Router();

router.use(authenticate, authorize(["ADMIN"]));

router.get("/stats", AdminController.stats);

/* Owners */
router.get("/owners/pending", AdminController.pendingOwners);
router.post("/owners/:ownerId/approve", AdminController.approveOwner);

/* Facilities */
router.get("/facilities/pending", AdminController.pendingFacilities);
router.post(
  "/facilities/:id/activate",
  AdminController.activateFacility
);

/* Bookings */
router.get("/bookings", AdminController.bookings);
router.post(
  "/bookings/:id/cancel",
  AdminController.cancelBooking
);

/* Reviews */
router.get("/reviews", AdminController.reviews);
router.delete("/reviews/:id", AdminController.removeReview);

export default router;
