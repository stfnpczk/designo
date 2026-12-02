"use server";

import { readContactValues, validateContact, type ContactFormState } from "@/lib/validation";

export async function submitContact(
  _prevState: ContactFormState,
  formData: FormData,
): Promise<ContactFormState> {
  const values = readContactValues(formData);
  const errors = validateContact(values);

  if (Object.keys(errors).length > 0) {
    return { status: "error", errors, values };
  }

  return { status: "success", name: values.name.trim() };
}
