export const sendSMS = async (
  phone: string,
  message: string
) => {
  // Replace with Twilio / MSG91 later
  console.log(`📱 SMS to ${phone}: ${message}`);
};
