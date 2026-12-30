import express from "express";
import { Role } from "../../../generated/prisma/enums";
import { checkAuth } from "../../middleware/checkAuth";
import { validateRequest } from "../../middleware/validateRequest";
import { reviewController } from "./review.controller";
import { ReviewValidation } from "./review.validation";

const router = express.Router();

router.get("/", reviewController.getAllReviews);

router.post(
  "/",
  checkAuth(Role.PATIENT),
  validateRequest(ReviewValidation.createReviewZodSchema),
  reviewController.giveReview,
);

router.get(
  "/my-reviews",
  checkAuth(Role.PATIENT, Role.DOCTOR),
  reviewController.myReviews,
);

router.patch(
  "/:id",
  checkAuth(Role.PATIENT),
  validateRequest(ReviewValidation.updateReviewZodSchema),
  reviewController.updateReview,
);

router.delete("/:id", checkAuth(Role.PATIENT), reviewController.deleteReview);

export const reviewRoutes = router;
