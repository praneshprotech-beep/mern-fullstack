import { z } from "zod";

const clean = (text) => text.replace(/[<>]/g, "");

const studentSchema = z.object({
    name: z.string()
        .trim()
        .min(4, "Name should be at least 4 characters long")
        .max(20, "Name should be at most 20 characters long")
        .regex(/^[A-Za-z0-9\s]+$/, "Invalid name")
        .transform(clean),
    email: z.string()
        .trim()
        .email("Invalid email")
        .transform((email) => clean(email).toLowerCase()),
    age: z.coerce.number()
        .min(18, "Age should be at least 18")
        .max(60, "Age should be at most 60"),
    course: z.enum(["CSE", "IT", "ECE", "EEE"], {
        error: "Select a course",
    }),
});

export default studentSchema;