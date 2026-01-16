import prisma from "../../config/prisma";
import { CreateFacilityInput } from "./facility.types";

export const createFacility = async (
  ownerUserId: string,
  data: CreateFacilityInput
) => {
  const owner = await prisma.facilityOwner.findUnique({
    where: { userId: ownerUserId }
  });

  if (!owner) {
    throw new Error("Owner profile not found");
  }

  if (!owner.isVerified) {
    throw new Error("Owner not verified");
  }

  const facility = await prisma.facility.create({
    data: {
      ownerId: owner.id,
      facilityName: data.facilityName,
      description: data.description,
      sportTypes: data.sportTypes,
      amenities: data.amenities,
      equipment: data.equipment,
      fullAddress: data.fullAddress,
      city: data.city,
      state: data.state,
      pincode: data.pincode,
      latitude: data.latitude,
      longitude: data.longitude,
      googleMapsUrl: data.googleMapsUrl,
      surfaceType: data.surfaceType,
      dimensions: data.dimensions,
      capacity: data.capacity,
      operatingHours: data.operatingHours,
      basePrice: data.basePrice,
      isActive: false // Admin approval required
    }
  });

  return facility;
};

export const getOwnerFacilities = async (ownerUserId: string) => {
  const owner = await prisma.facilityOwner.findUnique({
    where: { userId: ownerUserId }
  });

  if (!owner) {
    throw new Error("Owner profile not found");
  }

  return prisma.facility.findMany({
    where: { ownerId: owner.id },
    include: { media: true }
  });
};

export const toggleFacilityStatus = async (
  ownerUserId: string,
  facilityId: string,
  isActive: boolean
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

  return prisma.facility.update({
    where: { id: facilityId },
    data: { isActive }
  });
};

export const listPublicFacilities = async (city?: string) => {
  return prisma.facility.findMany({
    where: {
      isActive: true,
      ...(city && { city })
    },
    include: {
      media: true,
      owner: {
        select: {
          businessName: true,
          isVerified: true
        }
      }
    }
  });
};
