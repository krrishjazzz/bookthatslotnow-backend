import { Router } from "express";
import { authenticate } from "../../middlewares/auth.middleware";
import * as PaymentController from "./payment.controller";
import { razorpayWebhook } from "./payment.webhook";

const router = Router();

router.post(
  "/create-order",
  authenticate,
  PaymentController.createPaymentOrder
);

// Webhook (no auth)
router.post("/webhook", razorpayWebhook);

export default router;
