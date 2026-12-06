import { CONTACT_FIELDS, type ContactValues } from "./contact-fields";

export { CONTACT_FIELDS, validateContact } from "./contact-fields";
export type { ContactField, ContactValues } from "./contact-fields";

export async function sendContact(values: ContactValues, signal?: AbortSignal) {
  const response = await fetch("/api/send-email", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(
      Object.fromEntries(
        CONTACT_FIELDS.map((key) => [key, values[key].trim()]),
      ),
    ),
    signal,
  });
  const body = await response.json().catch(() => null);
  if (!response.ok || body?.success !== true) {
    const detail = [body?.error, body?.message].find(
      (value) => typeof value === "string" && value.trim(),
    );
    throw new Error(detail || "Failed to send message. Please try again.");
  }
}
