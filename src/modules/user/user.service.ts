import prisma from "../../config/prisma";

export const getMyBookings = async (
  userId: string,
  status?: string
) => {
  return prisma.booking.findMany({
    where: {
      userId,
      ...(status && { bookingStatus: status as any })
    },
    orderBy: { createdAt: "desc" },
    include: {
      facility: {
        select: {
          facilityName: true,
          city: true
        }
      }
    }
  });
};

export const getBookingDetail = async (
  userId: string,
  bookingId: string
) => {
  const booking = await prisma.booking.findUnique({
    where: { id: bookingId },
    include: {
      facility: true,
      payment: true
    }
  });

  if (!booking || booking.userId !== userId) {
    throw new Error("Booking not found");
  }

  return booking;
};

export const getWalletInfo = async (userId: string) => {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: {
      walletBalance: true,
      loyaltyPoints: true
    }
  });

  if (!user) throw new Error("User not found");

  return user;
};

export const addFavorite = async (
  userId: string,
  facilityId: string
) => {
  return prisma.favorite.create({
    data: { userId, facilityId }
  });
};

export const removeFavorite = async (
  userId: string,
  facilityId: string
) => {
  return prisma.favorite.deleteMany({
    where: { userId, facilityId }
  });
};

export const getFavorites = async (userId: string) => {
  return prisma.favorite.findMany({
    where: { userId },
    include: {
      facility: true
    }
  });
};

export const getNotifications = async (userId: string) => {
  return prisma.notification.findMany({
    where: { userId },
    orderBy: { createdAt: "desc" }
  });
};

export const markNotificationRead = async (
  userId: string,
  notificationId: string
) => {
  return prisma.notification.updateMany({
    where: { id: notificationId, userId },
    data: { isRead: true }
  });
};
