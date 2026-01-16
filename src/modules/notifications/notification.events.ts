import prisma from "../../config/prisma";
import { notifyUser } from "./notification.service";

/* BOOKING CONFIRMED */
export const bookingConfirmedEvent = async (
  bookingId: string
) => {
  const booking = await prisma.booking.findUnique({
    where: { id: bookingId },
    include: {
      user: true,
      facility: true
    }
  });

  if (!booking) return;

  await notifyUser({
    userId: booking.userId,
    title: "Booking Confirmed 🎉",
    message: `Your booking at ${booking.facility.facilityName} on ${booking.bookingDate.toDateString()} is confirmed.`,
    email: booking.user.email || undefined,
    phone: booking.user.phone || undefined
  });
};

/* BOOKING CANCELLED */
export const bookingCancelledEvent = async (
  bookingId: string
) => {
  const booking = await prisma.booking.findUnique({
    where: { id: bookingId },
    include: {
      user: true,
      facility: true
    }
  });

  if (!booking) return;

  await notifyUser({
    userId: booking.userId,
    title: "Booking Cancelled",
    message: `Your booking at ${booking.facility.facilityName} has been cancelled.`,
    email: booking.user.email || undefined,
    phone: booking.user.phone || undefined
  });
};
