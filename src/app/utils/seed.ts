/* eslint-disable @typescript-eslint/no-explicit-any */
import { Role } from "../../generated/prisma/enums";
import { envVars } from "../config/env";
import { auth } from "../lib/auth";
import { prisma } from "../lib/prisma";

export const seedSuperAdmin = async () => {
  try {
    const isSuperAdminExists = await prisma.user.findFirst({
      where: {
        role: Role.SUPER_ADMIN,
      },
    });

    if (isSuperAdminExists) {
      console.log("Super admin already exists. skipping seeding super admin");
      return;
    }

    const superAdminUser = await auth.api.signUpEmail({
      body: {
        name: "super admin",
        password: envVars.SUPER_ADMIN_PASSWORD,
        email: envVars.SUPER_ADMIN_EMAIL,
        role: Role.SUPER_ADMIN,
        needPasswordChange: true,
        rememberMe: false,
      },
    });

    await prisma.$transaction(async (tx) => {
      await tx.user.update({
        where: {
          id: superAdminUser.user.id,
        },
        data: {
          emailVerified: true,
        },
      });

      await tx.superAdmin.create({
        data: {
          userId: superAdminUser.user.id,
          name: "super admin",
          email: envVars.SUPER_ADMIN_EMAIL,
        },
      });
    });

    const superAdmin = await prisma.superAdmin.findFirst({
      where: {
        email: envVars.SUPER_ADMIN_EMAIL,
      },
      include: {
        user: true,
      },
    });

    console.log("Super admin created:", superAdmin);
  } catch (error: any) {
    console.log("Error seeding super admin:", error);
    await prisma.user.delete({
      where: {
        email: envVars.SUPER_ADMIN_EMAIL,
      },
    });
  }
};
