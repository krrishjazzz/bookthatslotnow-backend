import { Request, Response } from "express";
import * as AdminService from "./admin.service";

/* DASHBOARD */
export const stats = async (_: Request, res: Response) => {
  const data = await AdminService.getPlatformStats();
  res.json(data);
};

/* OWNERS */
export const pendingOwners = async (_: Request, res: Response) => {
  const owners = await AdminService.getPendingOwners();
  res.json(owners);
};

export const approveOwner = async (req: Request, res: Response) => {
  const owner = await AdminService.verifyOwner(req.params.ownerId as string);
  res.json(owner);
};

/* FACILITIES */
export const pendingFacilities = async (
  _: Request,
  res: Response
) => {
  const facilities = await AdminService.getPendingFacilities();
  res.json(facilities);
};

export const activateFacility = async (
  req: Request,
  res: Response
) => {
  const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  const facility = await AdminService.activateFacility(
    req.params.id as string,
    req.body.isActive
  );
  res.json(facility);
};

/* BOOKINGS */
export const bookings = async (_: Request, res: Response) => {
  const bookings = await AdminService.getAllBookings();
  res.json(bookings);
};

export const cancelBooking = async (
  req: Request,
  res: Response
) => {
  const booking = await AdminService.forceCancelBooking(
    req.params.id as string,
    req.body.reason
  );
  res.json(booking);
};

/* REVIEWS */
export const reviews = async (_: Request, res: Response) => {
  const reviews = await AdminService.getAllReviews();
  res.json(reviews);
};

export const removeReview = async (
  req: Request,
  res: Response
) => {
  await AdminService.deleteReview(req.params.id as string);
  res.json({ message: "Review removed" });
};
