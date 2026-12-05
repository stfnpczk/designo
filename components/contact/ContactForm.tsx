"use client";

import {
  useActionState,
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type FocusEvent,
  type SubmitEvent,
} from "react";

import { submitContact } from "@/app/contact/actions";
import { FormField } from "@/components/contact/FormField";
import { Button } from "@/components/ui/Button";
import {
  CONTACT_FIELDS,
  CONTACT_MAX_LENGTH,
  INVALID_EMAIL_MESSAGE,
  readContactValues,
  validateContact,
  validateField,
  type ContactErrors,
  type ContactField,
  type ContactFormState,
} from "@/lib/validation";

const initialState: ContactFormState = { status: "idle" };

function focusField(form: HTMLFormElement | null, field: ContactField | undefined) {
  if (!form || !field) return;
  const element = form.elements.namedItem(field);
  if (element instanceof HTMLElement) element.focus();
}

function firstInvalid(errors: ContactErrors) {
  return CONTACT_FIELDS.find((field) => errors[field]);
}

function invalidFields(errors: ContactErrors) {
  return new Set(CONTACT_FIELDS.filter((field) => errors[field]));
}

function fieldOf(target: EventTarget) {
  if (!(target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement)) return;
  return { field: target.name as ContactField, value: target.value, label: target.labels?.[0] };
}

export function ContactForm({ labelledBy }: { labelledBy: string }) {
  const [state, formAction, pending] = useActionState(submitContact, initialState);
  const [errors, setErrors] = useState<ContactErrors>(state.status === "error" ? state.errors : {});
  const [restarted, setRestarted] = useState(false);
  const [prevState, setPrevState] = useState(state);
  const formRef = useRef<HTMLFormElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);
  const correcting = useRef(new Set<ContactField>());
  const [announcement, setAnnouncement] = useState("");
  const announcedField = useRef<ContactField>(undefined);
  const announceTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  if (state !== prevState) {
    setPrevState(state);
    setErrors(state.status === "error" ? state.errors : {});
    setRestarted(false);
  }

  useEffect(() => {
    correcting.current = state.status === "error" ? invalidFields(state.errors) : new Set();
    if (state.status === "error") focusField(formRef.current, firstInvalid(state.errors));
    if (state.status === "success") statusRef.current?.focus();
  }, [state]);

  useEffect(() => {
    if (restarted) focusField(formRef.current, "name");
  }, [restarted]);

  useEffect(() => () => clearTimeout(announceTimer.current), []);

  // Delayed so the focused field is read first
  function announce(field?: ContactField, text = "") {
    clearTimeout(announceTimer.current);
    announcedField.current = field;
    setAnnouncement("");
    if (text) announceTimer.current = setTimeout(() => setAnnouncement(text), 500);
  }

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    announce();
    const nextErrors = validateContact(readContactValues(new FormData(event.currentTarget)));
    setErrors(nextErrors);
    correcting.current = invalidFields(nextErrors);

    const first = firstInvalid(nextErrors);
    if (first) {
      event.preventDefault();
      focusField(event.currentTarget, first);
    }
  }

  function handleChange(event: ChangeEvent<HTMLFormElement>) {
    const input = fieldOf(event.target);
    if (!input || !errors[input.field]) return;
    if (validateField(input.field, input.value) !== errors[input.field]) {
      setErrors((current) => ({ ...current, [input.field]: undefined }));
      if (announcedField.current === input.field) announce();
    }
  }

  function handleBlur(event: FocusEvent<HTMLFormElement>) {
    const input = fieldOf(event.target);
    if (!input || !correcting.current.has(input.field)) return;
    const error = validateField(input.field, input.value);
    if (error && error !== errors[input.field]) {
      announce(input.field, `${input.label?.textContent}: ${error}`);
    }
    setErrors((current) => ({ ...current, [input.field]: error }));
  }

  if (state.status === "success" && !restarted) {
    return (
      <div
        ref={statusRef}
        role="status"
        tabIndex={-1}
        className="flex flex-col items-center gap-10 text-center outline-hidden motion-safe:animate-fade-up md:items-start md:gap-6 md:text-left"
      >
        <p className="text-body-mobile font-medium md:text-body">
          Thanks{state.name ? `, ${state.name}` : ""}. This is a demo form, so your message wasn’t
          sent.
        </p>
        <Button variant="light" onClick={() => setRestarted(true)}>
          Back to the form
        </Button>
      </div>
    );
  }

  const values = state.status === "error" ? state.values : undefined;

  return (
    <form
      ref={formRef}
      action={formAction}
      onSubmit={handleSubmit}
      onChange={handleChange}
      onBlur={handleBlur}
      noValidate
      aria-labelledby={labelledBy}
      className="flex flex-col"
    >
      <div className="flex flex-col gap-6.25">
        <FormField
          name="name"
          label="Name"
          type="text"
          autoComplete="name"
          required
          maxLength={CONTACT_MAX_LENGTH.name}
          defaultValue={values?.name}
          error={errors.name}
        />
        <FormField
          name="email"
          label="Email Address"
          type="email"
          autoComplete="email"
          required
          maxLength={CONTACT_MAX_LENGTH.email}
          defaultValue={values?.email}
          error={errors.email}
          longError={errors.email === INVALID_EMAIL_MESSAGE}
        />
        <FormField
          name="phone"
          label="Phone"
          type="tel"
          autoComplete="tel"
          maxLength={CONTACT_MAX_LENGTH.phone}
          defaultValue={values?.phone}
          error={errors.phone}
        />
        <FormField
          name="message"
          label="Your Message"
          type="textarea"
          required
          maxLength={CONTACT_MAX_LENGTH.message}
          defaultValue={values?.message}
          error={errors.message}
        />
      </div>
      <Button
        type="submit"
        variant="light"
        disabled={pending}
        className="mt-10 self-center disabled:cursor-progress md:mt-6 md:self-end"
      >
        {pending ? "Sending…" : "Submit"}
      </Button>
      <p aria-live="polite" className="sr-only">
        {announcement}
      </p>
    </form>
  );
}
