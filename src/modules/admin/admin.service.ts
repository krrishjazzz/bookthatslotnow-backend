import prisma from "../../config/prisma";

/* ===== DASHBOARD OVERVIEW ===== */
export const getPlatformStats = async () => {
  const [
    users,
    owners,
    facilities,
    bookings,
    revenue
  ] = await Promise.all([
    prisma.user.count(),
    prisma.facilityOwner.count(),
    prisma.facility.count(),
    prisma.booking.count(),
    prisma.booking.aggregate({
      _sum: { finalAmount: true },
      where: { bookingStatus: "CONFIRMED" }
    })
  ]);

  return {
    totalUsers: users,
    totalOwners: owners,
    totalFacilities: facilities,
    totalBookings: bookings,
    totalRevenue: revenue._sum.finalAmount || 0
  };
};

/* ===== OWNER APPROVAL ===== */
export const getPendingOwners = async () => {
  return prisma.facilityOwner.findMany({
    where: { isVerified: false },
    include: { user: true }
  });
};

export const verifyOwner = async (ownerId: string) => {
  return prisma.facilityOwner.update({
    where: { id: ownerId },
    data: { isVerified: true }
  });
};

/* ===== FACILITY APPROVAL ===== */
export const getPendingFacilities = async () => {
  return prisma.facility.findMany({
    where: { isActive: false },
    include: {
      owner: { include: { user: true } }
    }
  });
};

export const activateFacility = async (
  facilityId: string,
  isActive: boolean
) => {
  return prisma.facility.update({
    where: { id: facilityId },
    data: { isActive }
  });
};

/* ===== BOOKINGS MANAGEMENT ===== */
export const getAllBookings = async () => {
  return prisma.booking.findMany({
    include: {
      user: true,
      facility: true,
      payment: true
    },
    orderBy: { createdAt: "desc" }
  });
};

export const forceCancelBooking = async (
  bookingId: string,
  reason: string
) => {
  const booking = await prisma.booking.findUnique({
    where: { id: bookingId }
  });

  if (!booking) throw new Error("Booking not found");

  await prisma.timeSlot.updateMany({
    where: { id: { in: booking.slotIds } },
    data: { status: "AVAILABLE" }
  });

  return prisma.booking.update({
    where: { id: bookingId },
    data: {
      bookingStatus: "CANCELLED",
      paymentStatus: "REFUNDED",
      cancellationReason: reason
    }
  });
};

/* ===== REVIEW MODERATION ===== */
export const getAllReviews = async () => {
  return prisma.review.findMany({
    include: {
      user: true,
      facility: true
    },
    orderBy: { createdAt: "desc" }
  });
};

export const deleteReview = async (reviewId: string) => {
  return prisma.review.delete({
    where: { id: reviewId }
  });
};
