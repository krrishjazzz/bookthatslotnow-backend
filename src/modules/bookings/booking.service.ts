import prisma from "../../config/prisma";
import redis from "../../config/redis";
import { generateBookingRef } from "./booking.utils";
import { bookingConfirmedEvent } from "../notifications/notification.events";


const LOCK_TTL = 600; // 10 minutes

export const createBooking = async (
  userId: string,
  facilityId: string,
  slotIds: string[]
) => {
// 1. Lock slots
for (const slotId of slotIds) {
  const lockKey = `slot:${slotId}`;

  const lockAcquired = await redis.setnx(lockKey, userId);

  if (lockAcquired === 0) {
    throw new Error("One or more slots are already locked");
  }

  // Set expiry only if lock acquired
  await redis.expire(lockKey, LOCK_TTL);
}

  try {
    // 2. Fetch slots from DB
    const slots = await prisma.timeSlot.findMany({
      where: {
        id: { in: slotIds },
        status: "AVAILABLE"
      }
    });

    if (slots.length !== slotIds.length) {
      throw new Error("One or more slots are unavailable");
    }

    // 3. Calculate price
    const totalAmount = slots.reduce(
      (sum, slot) => sum + slot.price,
      0
    );

    // 4. Create booking (PENDING)
    const booking = await prisma.booking.create({
      data: {
        bookingRef: generateBookingRef(),
        userId,
        facilityId,
        bookingDate: slots[0].date,
        startTime: slots[0].startTime,
        endTime: slots[slots.length - 1].endTime,
        slotIds,
        totalSlots: slotIds.length,
        totalAmount,
        discountAmount: 0,
        finalAmount: totalAmount,
        bookingStatus: "PENDING",
        paymentStatus: "PENDING"
      }
    });

    return booking;
  } catch (error) {
    // Release locks on failure
    for (const slotId of slotIds) {
      await redis.del(`slot:${slotId}`);
    }
    throw error;
  }
};

export const confirmBooking = async (bookingId: string) => {
  const booking = await prisma.booking.findUnique({
    where: { id: bookingId }
  });

  if (!booking) throw new Error("Booking not found");

  // Mark slots as BOOKED
  await prisma.timeSlot.updateMany({
    where: { id: { in: booking.slotIds } },
    data: { status: "BOOKED" }
  });

  // Update booking
  await prisma.booking.update({
    where: { id: bookingId },
    data: {
      bookingStatus: "CONFIRMED",
      paymentStatus: "PAID"
    }
  });
  
  await bookingConfirmedEvent(booking.id);

  // Release Redis locks
  for (const slotId of booking.slotIds) {
    await redis.del(`slot:${slotId}`);
  }

  return true;
};

export const cancelBooking = async (
  userId: string,
  bookingId: string
) => {
  const booking = await prisma.booking.findUnique({
    where: { id: bookingId }
  });

  if (!booking || booking.userId !== userId) {
    throw new Error("Unauthorized");
    }
    
  await bookingConfirmedEvent(booking.id);


  // Free slots
  await prisma.timeSlot.updateMany({
    where: { id: { in: booking.slotIds } },
    data: { status: "AVAILABLE" }
  });

  await prisma.booking.update({
    where: { id: bookingId },
    data: {
      bookingStatus: "CANCELLED",
      paymentStatus: "REFUNDED"
    }
  });

  return true;
};
