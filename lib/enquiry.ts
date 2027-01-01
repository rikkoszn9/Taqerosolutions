/** Shared by the form and the API route, so both apply the same rules. */

export const serviceOptions = [
  "AI Chatbot",
  "Business Automation",
  "AI Lead Generation",
  "AI Customer Support",
  "Custom AI Solution",
  "Not Sure Yet",
] as const;
export type ServiceOption = (typeof serviceOptions)[number];

export const budgetOptions = [
  "Under €500",
  "€500–€1,000",
  "€1,000–€3,000",
  "€3,000–€5,000",
  "€5,000+",
  "Not sure yet",
] as const;

export const fieldNames = [
  "name",
  "business",
  "email",
  "website",
  "service",
  "message",
  "budget",
  "additional",
] as const;
export type FieldName = (typeof fieldNames)[number];
export type Enquiry = Record<FieldName, string>;
export type EnquiryErrors = Partial<Record<FieldName, string>>;

const limits: Record<FieldName, number> = {
  name: 100,
  business: 150,
  email: 200,
  website: 300,
  service: 60,
  message: 4000,
  budget: 60,
  additional: 3000,
};

export function normalise(input: unknown): Enquiry {
  const source =
    typeof input === "object" && input !== null
      ? (input as Record<string, unknown>)
      : {};
  return Object.fromEntries(
    fieldNames.map((field) => {
      const value = source[field];
      return [field, typeof value === "string" ? value.trim() : ""];
    }),
  ) as Enquiry;
}

function isWebsite(value: string) {
  try {
    const url = new URL(/^https?:\/\//i.test(value) ? value : `https://${value}`);
    return /^[^\s.]+(\.[^\s.]+)+$/.test(url.hostname);
  } catch {
    return false;
  }
}

export function validate(e: Enquiry): EnquiryErrors {
  const errors: EnquiryErrors = {};

  if (!e.name) errors.name = "Enter your full name.";
  if (!e.business) errors.business = "Enter your business name.";
  if (!e.email) errors.email = "Enter your email address.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e.email))
    errors.email = "Check the email address. It should look like name@company.com.";
  if (e.website && !isWebsite(e.website))
    errors.website = "Check the website address. It should look like company.com.";
  if (!e.service) errors.service = "Choose a service, or “Not Sure Yet”.";
  else if (!(serviceOptions as readonly string[]).includes(e.service))
    errors.service = "Choose a service from the list.";
  if (!e.message) errors.message = "Tell us what you want to automate.";
  else if (e.message.length < 20)
    errors.message = "Add a little more detail, at least one full sentence.";
  if (e.budget && !(budgetOptions as readonly string[]).includes(e.budget))
    errors.budget = "Choose a budget from the list.";

  for (const field of fieldNames) {
    if (!errors[field] && e[field].length > limits[field])
      errors[field] = `Keep this under ${limits[field].toLocaleString("en-GB")} characters.`;
  }
  return errors;
}
