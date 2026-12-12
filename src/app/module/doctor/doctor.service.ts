import status from "http-status";
import AppError from "../../errorHelpers/AppError";
import { prisma } from "../../lib/prisma";
import { IUpdateDoctorPayload } from "./doctor.interface";
import { QueryBuilder } from "../../utils/QueryBuilder";
import {
  doctorFilterableFields,
  doctorIncludeConfig,
  doctorSearchableFields,
} from "./doctor.constant";
import { IQueryParams } from "../../interfaces/queryBulder.interface";
import { Doctor, Prisma } from "../../../generated/prisma/browser";

const getAllDoctor = async (query: IQueryParams) => {
  // const result = await prisma.doctor.findMany({
  //   where: {
  //     isDeleted: false,
  //   },
  //   orderBy: {
  //     createdAt: "desc",
  //   },
  //   select: {
  //     user: true,
  //     specialties: {
  //       select: {
  //         specialty: {
  //           select: {
  //             id: true,
  //             title: true,
  //           },
  //         },
  //       },
  //     },
  //   },
  // });

  // const doctors = result.map((doctor) => ({
  //   ...doctor,
  //   specialties: doctor.specialties.map((s) => s.specialty),
  // }));

  // return doctors;

  const queryBuilder = new QueryBuilder<
    Doctor,
    Prisma.DoctorWhereInput,
    Prisma.DoctorInclude
  >(prisma.doctor, query, {
    searchableFields: doctorSearchableFields,
    filterableFields: doctorFilterableFields,
  });

  const result = await queryBuilder
    .search()
    .filter()
    .where({
      isDeleted: false,
    })
    .include({
      user: true,
      specialties: {
        include:{
          specialty: true,
        }
      }
    })
    .dynamicInclude(doctorIncludeConfig)
    .paginate()
    .sort()
    .fields()
    .execute();

  return result;
};

const getDoctorById = async (id: string) => {
  const result = await prisma.doctor.findUnique({
    where: {
      id,
      isDeleted: false,
    },
    include: {
      specialties: {
        include: {
          specialty: true,
        },
      },
    },
  });

  if (!result) {
    throw new AppError(status.NOT_FOUND, "Doctor not found");
  }

  const doctor = {
    ...result,
    specialties: result.specialties.map((s) => s.specialty),
  };

  return doctor;
};

const updateDoctor = async (id: string, payload: IUpdateDoctorPayload) => {
  // check if doctor exist
  const isDoctorExists = await prisma.doctor.findUnique({
    where: {
      id,
    },
  });

  if (!isDoctorExists) {
    throw new AppError(status.NOT_FOUND, "Doctor not found");
  }

  const { specialties, ...doctorData } = payload;

  const updatedDoctor = await prisma.doctor.update({
    where: {
      id,
    },
    data: doctorData,
    include: {
      specialties: {
        include: {
          specialty: true,
        },
      },
    },
  });

  // If specialties are provided, update them separately
  if (specialties && specialties.length > 0) {
    // Delete old Specialties
    await prisma.doctorSpecialty.deleteMany({
      where: { doctorId: id },
    });

    // Add new Specialties
    const specialtiesData = specialties.map((specialtyId) => ({
      doctorId: id,
      specialtyId,
    }));

    await prisma.doctorSpecialty.createMany({
      data: specialtiesData,
    });
  }

  const result = await prisma.doctor.findUnique({
    where: {
      id,
    },
    include: {
      specialties: {
        include: {
          specialty: true,
        },
      },
    },
  });

  return {
    ...result,
    specialties: result?.specialties.map((s) => s.specialty),
  };
};

const softDeleteDoctor = async (id: string) => {
  // check if doctor exist or deleted already
  const doctorExists = await prisma.doctor.findUnique({
    where: { id },
  });

  if (!doctorExists) {
    throw new AppError(status.NOT_FOUND, "Doctor not found");
  }

  if (doctorExists.isDeleted) {
    throw new AppError(status.NOT_FOUND, "Doctor is already deleted");
  }

  // mark doctor as deleted
  const result = await prisma.doctor.update({
    where: { id },
    data: {
      isDeleted: true,
      deletedAt: new Date(),
    },
  });

  return result;
};

export const doctorService = {
  getAllDoctor,
  getDoctorById,
  updateDoctor,
  softDeleteDoctor,
};
