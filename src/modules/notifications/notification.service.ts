import prisma from "../../config/prisma";
import { sendEmail } from "../../config/email";
import { sendSMS } from "../../config/sms";

export const notifyUser = async ({
  userId,
  title,
  message,
  email,
  phone
}: {
  userId: string;
  title: string;
  message: string;
  email?: string;
  phone?: string;
}) => {
  // Save in-app notification
  await prisma.notification.create({
    data: {
      userId,
      title,
      message
    }
  });

  // Email
  if (email) {
    await sendEmail(
      email,
      title,
      `<p>${message}</p>`
    );
  }

  // SMS
  if (phone) {
    await sendSMS(phone, message);
  }
};
