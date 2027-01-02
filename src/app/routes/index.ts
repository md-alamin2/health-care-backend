import { Router } from "express";
import { specialtyRoute } from "../module/specialty/specialty.route";
import { authRoutes } from "../module/auth/auth.route";
import { userRoute } from "../module/user/user.route";
import { doctorRoutes } from "../module/doctor/doctor.route";
import { adminRoutes } from "../module/admin/admin.route";
import { superAdminRoutes } from "../module/superAdmin/superAdmin.route";
import { scheduleRoutes } from "../module/schedule/schedule.route";
import { doctorScheduleRoutes } from "../module/doctorSchedule/doctorSchedule.route";
import { appointmentRoutes } from "../module/appointment/appointment.route";
import { patientRoutes } from "../module/patient/patient.route";
import { reviewRoutes } from "../module/review/review.route";
import { PrescriptionRoutes } from "../module/prescription/prescription.route";
import { StatsRoutes } from "../module/stats/stats.route";

const router = Router();

// Mount the specialtyRoute at the "/specialties" path
router.use("/specialties", specialtyRoute);

router.use("/auth", authRoutes);

router.use("/users", userRoute);

router.use("/doctors", doctorRoutes);

router.use("/admins", adminRoutes);

router.use("/super-admins", superAdminRoutes);

router.use("/schedule", scheduleRoutes);

router.use("/doctor-schedules", doctorScheduleRoutes);

router.use("/appointments", appointmentRoutes);

router.use("/patients", patientRoutes);

router.use("/reviews", reviewRoutes);

router.use("/prescriptions", PrescriptionRoutes);

router.use("/stats", StatsRoutes);

export const indexRoute = router;
