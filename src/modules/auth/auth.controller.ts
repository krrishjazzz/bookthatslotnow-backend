import { Request, Response } from "express";
import * as AuthService from "./auth.service";

export const signup = async (req: Request, res: Response) => {
  try {
    const result = await AuthService.signup(req.body);
    res.status(201).json(result);
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};

export const login = async (req: Request, res: Response) => {
  try {
    const result = await AuthService.login(req.body);
    res.status(200).json(result);
  } catch (error: any) {
    res.status(401).json({ message: error.message });
  }
};
