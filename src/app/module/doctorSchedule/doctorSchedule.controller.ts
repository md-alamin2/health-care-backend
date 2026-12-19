import { Request, Response } from "express";
import status from "http-status";
import { catchAsync } from "../../shared/catchAsync";
import { sendResponse } from "../../shared/sendResponse";
import { doctorScheduleService } from "./doctorSchedule.service";
import { IQueryParams } from "../../interfaces/queryBulder.interface";

const createMyDoctorSchedule = catchAsync(
  async (req: Request, res: Response) => {
    const payload = req.body;
    const user = req.user;
    const doctorSchedule = await doctorScheduleService.createMyDoctorSchedule(
      user,
      payload,
    );
    sendResponse(res, {
      success: true,
      httpStatusCode: status.CREATED,
      message: "Doctor schedule created successfully",
      data: doctorSchedule,
    });
  },
);

const getMyDoctorSchedules = catchAsync(async (req: Request, res: Response) => {
  const user = req.user;
  const query = req.query;
  const result = await doctorScheduleService.getMyDoctorSchedule(
    user,
    query as IQueryParams,
  );
  sendResponse(res, {
    success: true,
    httpStatusCode: status.OK,
    message: "Doctor schedules retrieved successfully",
    data: result.data,
    meta: result.meta,
  });
});

const getAllDoctorSchedules = catchAsync(
  async (req: Request, res: Response) => {
    const query = req.query;
    const result = await doctorScheduleService.getAllDoctorSchedules(
      query as IQueryParams,
    );
    sendResponse(res, {
      success: true,
      httpStatusCode: status.OK,
      message: "All doctor schedules retrieved successfully",
      data: result.data,
      meta: result.meta,
    });
  },
);

const getDoctorScheduleById = catchAsync(
  async (req: Request, res: Response) => {
    const doctorId = req.params.doctorId;
    const scheduleId = req.params.scheduleId;
    const doctorSchedule = await doctorScheduleService.getDoctorScheduleById(
      doctorId as string,
      scheduleId as string,
    );
    sendResponse(res, {
      success: true,
      httpStatusCode: status.OK,
      message: "Doctor schedule retrieved successfully",
      data: doctorSchedule,
    });
  },
);

const updateMyDoctorSchedule = catchAsync(
  async (req: Request, res: Response) => {
    const payload = req.body;
    const user = req.user;
    const updatedDoctorSchedule =
      await doctorScheduleService.updateMyDoctorSchedule(
        user,
        payload,
      );
    sendResponse(res, {
      success: true,
      httpStatusCode: status.OK,
      message: "Doctor schedule updated successfully",
      data: updatedDoctorSchedule,
    });
  },
);

const deleteMyDoctorSchedule = catchAsync(
  async (req: Request, res: Response) => {
    const id = req.params.id;
    const user = req.user;
    await doctorScheduleService.deleteMyDoctorSchedule(id as string, user);
    sendResponse(res, {
      success: true,
      httpStatusCode: status.OK,
      message: "Doctor schedule deleted successfully",
    });
  },
);

export const DoctorScheduleController = {
  createMyDoctorSchedule,
  getMyDoctorSchedules,
  getAllDoctorSchedules,
  getDoctorScheduleById,
  updateMyDoctorSchedule,
  deleteMyDoctorSchedule,
};
