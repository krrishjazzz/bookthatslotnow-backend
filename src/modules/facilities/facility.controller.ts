import { Response } from "express";
import { AuthRequest } from "../../middlewares/auth.middleware";
import * as FacilityService from "./facility.service";

export const createFacility = async (
  req: AuthRequest,
  res: Response
) => {
  try {
    const facility = await FacilityService.createFacility(
      req.user.userId,
      req.body
    );
    res.status(201).json(facility);
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};

export const getMyFacilities = async (
  req: AuthRequest,
  res: Response
) => {
  try {
    const facilities = await FacilityService.getOwnerFacilities(
      req.user.userId
    );
    res.json(facilities);
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};

export const toggleFacility = async (
  req: AuthRequest,
  res: Response
) => {
  try {
    const { facilityId, isActive } = req.body;
    const facility = await FacilityService.toggleFacilityStatus(
      req.user.userId,
      facilityId,
      isActive
    );
    res.json(facility);
  } catch (error: any) {
    res.status(403).json({ message: error.message });
  }
};

export const listFacilities = async (
  req: any,
  res: Response
) => {
  const facilities = await FacilityService.listPublicFacilities(
    req.query.city
  );
  res.json(facilities);
};
