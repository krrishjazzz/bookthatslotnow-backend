import { Response } from "express";
import { AuthRequest } from "../../middlewares/auth.middleware";
import * as UserService from "./user.service";

export const myBookings = async (
  req: AuthRequest,
  res: Response
) => {
  try {
    const bookings = await UserService.getMyBookings(
      req.user.userId,
      req.query.status as string
    );
    res.json(bookings);
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};

export const bookingDetail = async (
  req: AuthRequest,
  res: Response
) => {
  try {
    const booking = await UserService.getBookingDetail(
      req.user.userId,
      req.params.id as string
    );
    res.json(booking);
  } catch (error: any) {
    res.status(404).json({ message: error.message });
  }
};

export const walletInfo = async (
  req: AuthRequest,
  res: Response
) => {
  try {
    const wallet = await UserService.getWalletInfo(
      req.user.userId
    );
    res.json(wallet);
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};

export const addFavorite = async (
  req: AuthRequest,
  res: Response
) => {
  try {
    const fav = await UserService.addFavorite(
      req.user.userId,
      req.body.facilityId
    );
    res.status(201).json(fav);
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};

export const removeFavorite = async (
  req: AuthRequest,
  res: Response
) => {
  try {
    await UserService.removeFavorite(
      req.user.userId,
      req.params.facilityId as string
    );
    res.json({ message: "Removed from favorites" });
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};

export const favorites = async (
  req: AuthRequest,
  res: Response
) => {
  const favs = await UserService.getFavorites(req.user.userId);
  res.json(favs);
};

export const notifications = async (
  req: AuthRequest,
  res: Response
) => {
  const notes = await UserService.getNotifications(req.user.userId);
  res.json(notes);
};

export const markRead = async (
  req: AuthRequest,
  res: Response
) => {
  await UserService.markNotificationRead(
    req.user.userId,
    req.params.id as string
  );
  res.json({ message: "Marked as read" });
};
