import { z } from "zod";

/** Exactly 10 digits, Indian mobile (starts with 6–9) */
const indianMobileSchema = z
  .string()
  .trim()
  .min(1, "Mobile number is required")
  .regex(/^\d+$/, "Mobile number must contain digits only")
  .length(10, "Enter a 10-digit mobile number")
  .regex(/^[6-9]\d{9}$/, "Enter a valid Indian mobile number (starts with 6–9)");

export const bookingSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Name is required")
    .min(2, "Please enter your full name")
    .max(80, "Name is too long"),
  phone: indianMobileSchema,
  email: z
    .string()
    .trim()
    .refine(
      (v) => v === "" || z.string().email().safeParse(v).success,
      "Enter a valid email address",
    ),
  service: z.string().optional(),
  date: z.string().optional(),
});

export type BookingFormValues = z.infer<typeof bookingSchema>;

export async function submitBooking(values: BookingFormValues) {
  const key = import.meta.env.VITE_WEB3FORMS_KEY as string | undefined;
  if (!key?.trim()) {
    throw new Error("Booking is not configured yet. Please Call or WhatsApp us instead.");
  }

  const phoneDisplay = `+91 ${values.phone}`;

  const details = [
    `Patient Name: ${values.name}`,
    `Phone: ${phoneDisplay}`,
    `Email: ${values.email?.trim() || "Not provided"}`,
    `Treatment Interest: ${values.service || "Not specified"}`,
    `Preferred Date: ${values.date || "Flexible"}`,
    `Submitted At: ${new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" })}`,
  ].join("\n");

  let res: Response;
  try {
    res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        access_key: key,
        subject: `New Appointment Request — ${values.name}${values.service ? ` (${values.service})` : ""}`,
        from_name: "Dr Jain Dental Studio Website",
        replyto: values.email?.trim() || undefined,
        name: values.name,
        email: values.email?.trim() || "ishikathakur428@gmail.com",
        phone: phoneDisplay,
        treatment_interest: values.service || "Not specified",
        preferred_date: values.date || "Flexible",
        message: details,
      }),
    });
  } catch {
    throw new Error("Network error. Check your connection, or Call / WhatsApp us directly.");
  }

  let data: { success?: boolean; message?: string } = {};
  try {
    data = (await res.json()) as { success?: boolean; message?: string };
  } catch {
    throw new Error("Could not send your request. Please try again, or Call / WhatsApp us.");
  }

  if (!res.ok || !data.success) {
    throw new Error(data.message || "Could not send your request. Please try again, or Call / WhatsApp us.");
  }
  return data;
}
