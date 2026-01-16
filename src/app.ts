import express from "express";
import cors from "cors";

const app = express();

import authRoutes from "./modules/auth/auth.routes";
import ownerRoutes from "./modules/owners/owner.routes";
import facilityRoutes from "./modules/facilities/facility.routes";
import mediaRoutes from "./modules/media/media.routes";
import slotRoutes from "./modules/slots/slot.routes";
import bookingRoutes from "./modules/bookings/booking.routes";
import paymentRoutes from "./modules/payments/payment.routes";
import userRoutes from "./modules/user/user.routes";
import ownerDashboardRoutes from "./modules/owner-dashboard/ownerDashboard.routes";
import adminRoutes  from "./modules/admin/admin.routes";



app.use(cors());

app.use(
  "/api/payments/webhook",
  express.raw({ type: "application/json" })
);
  
app.use(express.json());

app.use("/api/facilities", facilityRoutes);

app.use("/api/auth", authRoutes);
app.use("/api/owners", ownerRoutes);
app.use("/api/media", mediaRoutes);
app.use("/api/slots", slotRoutes);
app.use("/api/bookings", bookingRoutes);
app.use("/api/payments", paymentRoutes);
app.use("/api/user", userRoutes);
app.use("/api/owner", ownerDashboardRoutes);
app.use("/api/admin", adminRoutes);


app.get("/health", (_, res) => {
  res.status(200).json({
    status: "OK",
    service: "BookThatSlotNow Backend",
    timestamp: new Date()
  });
});



export default app;
