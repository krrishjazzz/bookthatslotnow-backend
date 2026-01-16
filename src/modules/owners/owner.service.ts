import prisma from "../../config/prisma";
import { CreateOwnerInput } from "./owner.types";

export const createOwnerProfile = async (
  userId: string,
  data: CreateOwnerInput
) => {
  const existingOwner = await prisma.facilityOwner.findUnique({
    where: { userId }
  });

  if (existingOwner) {
    throw new Error("Owner profile already exists");
  }

  const owner = await prisma.facilityOwner.create({
    data: {
      userId,
      businessName: data.businessName,
      gstNumber: data.gstNumber,
      panNumber: data.panNumber,
      bankAccount: data.bankAccount,
      ifscCode: data.ifscCode,
      isVerified: false
    }
  });

  // Upgrade user role → OWNER
  await prisma.user.update({
    where: { id: userId },
    data: { role: "OWNER" }
  });

  return owner;
};

export const getOwnerProfile = async (userId: string) => {
  const owner = await prisma.facilityOwner.findUnique({
    where: { userId },
    include: { facilities: true }
  });

  if (!owner) {
    throw new Error("Owner profile not found");
  }

  return owner;
};
