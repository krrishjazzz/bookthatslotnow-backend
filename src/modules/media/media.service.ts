import cloudinary from "../../config/cloudinary";
import prisma from "../../config/prisma";

export const uploadFacilityMedia = async (
  ownerUserId: string,
  facilityId: string,
  files: Express.Multer.File[]
) => {
  const owner = await prisma.facilityOwner.findUnique({
    where: { userId: ownerUserId }
  });

  if (!owner) throw new Error("Owner not found");

  const facility = await prisma.facility.findUnique({
    where: { id: facilityId }
  });

  if (!facility || facility.ownerId !== owner.id) {
    throw new Error("Unauthorized");
  }

  const existingMedia = await prisma.facilityMedia.findMany({
    where: { facilityId }
  });

  const photoCount = existingMedia.filter(m => m.mediaType === "PHOTO").length;
  const videoCount = existingMedia.filter(m => m.mediaType === "VIDEO").length;

  for (const file of files) {
    const isVideo = file.mimetype.startsWith("video");

    if (isVideo && videoCount >= 1) {
      throw new Error("Only 1 video allowed");
    }

    if (!isVideo && photoCount >= 10) {
      throw new Error("Max 10 photos allowed");
    }

    const result = await cloudinary.uploader.upload_stream({
      resource_type: isVideo ? "video" : "image",
      folder: `bookthatslotnow/facilities/${facilityId}`
    }, async (error, result) => {
      if (error || !result) throw error;

      await prisma.facilityMedia.create({
        data: {
          facilityId,
          mediaType: isVideo ? "VIDEO" : "PHOTO",
          mediaUrl: result.secure_url,
          displayOrder: existingMedia.length + 1
        }
      });
    });

    result.end(file.buffer);
  }

  return { message: "Media uploaded successfully" };
};
