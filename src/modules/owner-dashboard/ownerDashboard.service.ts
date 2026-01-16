import prisma from "../../config/prisma";
import { BookingStatus } from "@prisma/client";

export const getOwnerFacilities = async (ownerUserId: string) => {
  const owner = await prisma.facilityOwner.findUnique({
    where: { userId: ownerUserId }
  });
  if (!owner) throw new Error("Owner not found");

  return prisma.facility.findMany({
    where: { ownerId: owner.id }
  });
};

export const getOwnerBookings = async (
  ownerUserId: string,
  status?: BookingStatus
) => {
  const owner = await prisma.facilityOwner.findUnique({
    where: { userId: ownerUserId }
  });
  if (!owner) throw new Error("Owner not found");

  return prisma.booking.findMany({
    where: {
      facility: { ownerId: owner.id },
      ...(status && { bookingStatus: status })
    },
    orderBy: { bookingDate: "asc" },
    include: {
      user: {
        select: {
          name: true,
          phone: true
        }
      },
      facility: {
        select: {
          facilityName: true
        }
      }
    }
  });
};


export const getBookingDetailForOwner = async (
  ownerUserId: string,
  bookingId: string
) => {
  const owner = await prisma.facilityOwner.findUnique({
    where: { userId: ownerUserId }
  });

  const booking = await prisma.booking.findUnique({
    where: { id: bookingId },
    include: {
      user: true,
      facility: true,
      payment: true
    }
  });

  if (!owner || !booking || booking.facility.ownerId !== owner.id) {
    throw new Error("Unauthorized");
  }

  return booking;
};

export const getCalendarSlots = async (
  ownerUserId: string,
  facilityId: string,
  date: Date
) => {
  const owner = await prisma.facilityOwner.findUnique({
    where: { userId: ownerUserId }
  });

  const facility = await prisma.facility.findUnique({
    where: { id: facilityId }
  });

  if (!owner || !facility || facility.ownerId !== owner.id) {
    throw new Error("Unauthorized");
  }

  return prisma.timeSlot.findMany({
    where: {
      facilityId,
      date
    },
    orderBy: { startTime: "asc" }
  });
};

export const getRevenueSummary = async (
  ownerUserId: string
) => {
  const owner = await prisma.facilityOwner.findUnique({
    where: { userId: ownerUserId }
  });
  if (!owner) throw new Error("Owner not found");

  const bookings = await prisma.booking.findMany({
    where: {
      facility: { ownerId: owner.id },
      bookingStatus: "CONFIRMED"
    }
  });

  const totalRevenue = bookings.reduce(
    (sum, b) => sum + b.finalAmount,
    0
  );

  return {
    totalBookings: bookings.length,
    totalRevenue,
    commission: Math.round(
      (totalRevenue * owner.commissionRate) / 100
    ),
    netEarnings:
      totalRevenue -
      Math.round(
        (totalRevenue * owner.commissionRate) / 100
      )
  };
};

export const respondToReview = async (
  ownerUserId: string,
  reviewId: string,
  response: string
) => {
  const owner = await prisma.facilityOwner.findUnique({
    where: { userId: ownerUserId }
  });

  const review = await prisma.review.findUnique({
    where: { id: reviewId },
    include: { facility: true }
  });

  if (!owner || !review || review.facility.ownerId !== owner.id) {
    throw new Error("Unauthorized");
  }

  return prisma.review.update({
    where: { id: reviewId },
    data: {
      ownerResponse: response
    }
  });
};
