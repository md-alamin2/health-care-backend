import z from "zod";

const createSpecialtyZodSchema = z.object({
    title: z.string("Title is required").min(1, "Title is required"),
    description: z.string("Description is required").optional(),
})

export const specialtyValidation = {
    createSpecialtyZodSchema,
}