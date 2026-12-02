export type ContactValues = {
  name: string;
  email: string;
  phone: string;
  message: string;
};

export type ContactField = keyof ContactValues;

export type ContactErrors = Partial<Record<ContactField, string>>;

export type ContactFormState =
  | { status: "idle" }
  | { status: "error"; errors: ContactErrors; values: ContactValues }
  | { status: "success"; name: string };

export const CONTACT_FIELDS: ContactField[] = ["name", "email", "phone", "message"];

export const CONTACT_MAX_LENGTH: Record<ContactField, number> = {
  name: 100,
  email: 254,
  phone: 30,
  message: 2000,
};

export const EMPTY_MESSAGE = "Can’t be empty";
export const INVALID_EMAIL_MESSAGE = "Please use a valid email address";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateField(field: ContactField, value: string): string | undefined {
  const trimmed = value.trim();

  switch (field) {
    case "name":
    case "message":
      return trimmed ? undefined : EMPTY_MESSAGE;
    case "email":
      if (!trimmed) return EMPTY_MESSAGE;
      return EMAIL_PATTERN.test(trimmed) ? undefined : INVALID_EMAIL_MESSAGE;
    case "phone":
      return undefined;
  }
}

export function validateContact(values: ContactValues): ContactErrors {
  const errors: ContactErrors = {};
  for (const field of CONTACT_FIELDS) {
    const error = validateField(field, values[field]);
    if (error) errors[field] = error;
  }
  return errors;
}

export function readContactValues(formData: FormData): ContactValues {
  const read = (field: ContactField) => {
    const value = formData.get(field);
    return typeof value === "string" ? value.slice(0, CONTACT_MAX_LENGTH[field]) : "";
  };

  return {
    name: read("name"),
    email: read("email"),
    phone: read("phone"),
    message: read("message"),
  };
}
