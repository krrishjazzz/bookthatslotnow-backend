import { Response } from "express";
import { AuthRequest } from "../../middlewares/auth.middleware";
import * as OwnerDashboardService from "./ownerDashboard.service";
import { BookingStatus } from "@prisma/client";

export const myFacilities = async (
  req: AuthRequest,
  res: Response
) => {
  const facilities =
    await OwnerDashboardService.getOwnerFacilities(
      req.user.userId
    );
  res.json(facilities);
};

export const myBookings = async (
  req: AuthRequest,
  res: Response
) => {
  const bookings =
    await OwnerDashboardService.getOwnerBookings(
      req.user.userId,
      req.query.status as BookingStatus
    );
  res.json(bookings);
};

export const bookingDetail = async (
  req: AuthRequest,
  res: Response
) => {
  try {
    const booking =
      await OwnerDashboardService.getBookingDetailForOwner(
        req.user.userId,
        req.params.id as string
      );
    res.json(booking);
  } catch (error: any) {
    res.status(403).json({ message: error.message });
  }
};

export const calendar = async (
  req: AuthRequest,
  res: Response
) => {
  const slots =
    await OwnerDashboardService.getCalendarSlots(
      req.user.userId,
      req.query.facilityId as string,
      new Date(req.query.date as string)
    );
  res.json(slots);
};

export const revenue = async (
  req: AuthRequest,
  res: Response
) => {
  const summary =
    await OwnerDashboardService.getRevenueSummary(
      req.user.userId
    );
  res.json(summary);
};

export const reviewResponse = async (
  req: AuthRequest,
  res: Response
) => {
  try {
    const review =
      await OwnerDashboardService.respondToReview(
        req.user.userId,
        req.params.reviewId as string,
        req.body.response
      );
    res.json(review);
  } catch (error: any) {
    res.status(403).json({ message: error.message });
  }
};
