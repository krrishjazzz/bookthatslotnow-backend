import { v4 as uuidv4 } from "uuid";

export const generateBookingRef = () => {
  return "BTN-" + uuidv4().split("-")[0].toUpperCase();
};
