/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { Request, Response } from "express";
import { catchAsync } from "../../shared/catchAsync";
import { envVars } from "../../config/env";
import status from "http-status";
import { stripe } from "../../config/stripe.config";
import { paymentService } from "./payment.service";
import { sendResponse } from "../../shared/sendResponse";

const handleStripeWebhookEvent = catchAsync(
  async (req: Request, res: Response) => {
    const signature = req.headers["stripe-signature"] as string;
    const webhookSecret = envVars.STRIPE.STRIPE_WEBHOOK_SECRET;

    if (!signature || !webhookSecret) {
      console.error("Missing stripe signature or webhook secret");
      return res
        .status(status.BAD_REQUEST)
        .json({ message: "Missing stripe signature or webhook secret" });
    }

    let event;
    try {
      event = stripe.webhooks.constructEvent(
        req.body,
        signature,
        webhookSecret,
      );
    } catch (error: any) {
      console.error("Error processing stripe webhook:", error);
      return res
        .status(status.BAD_REQUEST)
        .json({ message: "Error processing stripe webhook" });
    }

    try {
      const result = await paymentService.handleStripeWebhookEvent(event);
      sendResponse(res, {
        httpStatusCode: status.OK,
        success: true,
        message: "Stripe webhook event process successfully",
        data: result,
      });
    } catch (error: any) {
      console.error("Error handling stripe webhook event:", error);
      sendResponse(res, {
        httpStatusCode: status.INTERNAL_SERVER_ERROR,
        success: false,
        message: "Error handling stripe webhook event",
      });
    }
  },
);

export const paymentController = {
  handleStripeWebhookEvent,
};
