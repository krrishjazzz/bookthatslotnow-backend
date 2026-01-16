import prisma from "../../config/prisma";
import { generateTimeSlots, isWeekend } from "./slot.utils";

type OperatingHours = {
  mon?: string;
  tue?: string;
  wed?: string;
  thu?: string;
  fri?: string;
  sat?: string;
  sun?: string;
};

export const generateSlotsForDate = async (
  facilityId: string,
  date: Date
) => {
  const facility = await prisma.facility.findUnique({
    where: { id: facilityId }
  });

  if (!facility) throw new Error("Facility not found");

  const dayKey = date
    .toLocaleDateString("en-US", { weekday: "short" })
    .toLowerCase() as keyof OperatingHours;

  const operatingHours = facility.operatingHours as OperatingHours;
  const hours = operatingHours[dayKey];

  if (!hours) return [];

  const [start, end] = hours.split("-");
  const slots = generateTimeSlots(start, end);

  const existingSlots = await prisma.timeSlot.findMany({
    where: { facilityId, date }
  });

  if (existingSlots.length > 0) return existingSlots;

  const weekend = isWeekend(date);
  const createdSlots = [];

  for (const slot of slots) {
    const created = await prisma.timeSlot.create({
      data: {
        facilityId,
        date,
        startTime: slot.start,
        endTime: slot.end,
        price: facility.basePrice,
        isWeekend: weekend,
        status: "AVAILABLE"
      }
    });

    createdSlots.push(created);
  }

  return createdSlots;
};

export const getAvailableSlots = async (
  facilityId: string,
  date: Date
) => {
  return prisma.timeSlot.findMany({
    where: {
      facilityId,
      date,
      status: "AVAILABLE"
    },
    orderBy: { startTime: "asc" }
  });
};

export const blockSlot = async (
  ownerUserId: string,
  slotId: string
) => {
  const slot = await prisma.timeSlot.findUnique({
    where: { id: slotId },
    include: { facility: true }
  });

  if (!slot) throw new Error("Slot not found");

  const owner = await prisma.facilityOwner.findUnique({
    where: { userId: ownerUserId }
  });

  if (!owner || slot.facility.ownerId !== owner.id) {
    throw new Error("Unauthorized");
  }

  return prisma.timeSlot.update({
    where: { id: slotId },
    data: { status: "BLOCKED" }
  });
};
