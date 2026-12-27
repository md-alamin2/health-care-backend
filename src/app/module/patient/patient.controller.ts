import { Request, Response } from "express";
import { catchAsync } from "../../shared/catchAsync";
import { patientService } from "./patient.service";
import { sendResponse } from "../../shared/sendResponse";
import status from "http-status";

const updateMyProfile = catchAsync(async (req: Request, res: Response) => {
  const user = req.user;
  const payload = req.body;
  const result = await patientService.updateProfile(user, payload);

  sendResponse(res, {
    httpStatusCode: status.OK,
    success: true,
    message: "Profile update successfully",
    data: result,
  });
});

export const patientController = {
  updateMyProfile,
};
