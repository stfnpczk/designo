import assert from "node:assert/strict";
import { describe, test } from "node:test";

import {
  CONTACT_MAX_LENGTH,
  EMPTY_MESSAGE,
  INVALID_EMAIL_MESSAGE,
  readContactValues,
  validateContact,
  validateField,
} from "../../lib/validation.ts";

describe("validateField: name and message", () => {
  for (const field of ["name", "message"] as const) {
    test(`${field}: empty and spaces only are errors`, () => {
      assert.equal(validateField(field, ""), EMPTY_MESSAGE);
      assert.equal(validateField(field, "   \n\t"), EMPTY_MESSAGE);
    });

    test(`${field}: any visible text is valid`, () => {
      assert.equal(validateField(field, "R"), undefined);
      assert.equal(validateField(field, "  Rose Caldwell  "), undefined);
    });
  }
});

describe("validateField: email", () => {
  test("empty and spaces only say can't be empty", () => {
    assert.equal(validateField("email", ""), EMPTY_MESSAGE);
    assert.equal(validateField("email", "   "), EMPTY_MESSAGE);
  });

  test("badly formatted addresses are rejected", () => {
    for (const value of [
      "rose",
      "rose@",
      "rose@example",
      "@example.com",
      "rose @example.com",
      "rose@@example.com",
    ]) {
      assert.equal(validateField("email", value), INVALID_EMAIL_MESSAGE, value);
    }
  });

  test("well formed addresses are accepted", () => {
    for (const value of [
      "rose@example.com",
      "r.c+tag@mail.example.co.uk",
      "  rose@example.com  ",
    ]) {
      assert.equal(validateField("email", value), undefined, value);
    }
  });
});

describe("validateField: phone", () => {
  test("is optional and not format-checked", () => {
    assert.equal(validateField("phone", ""), undefined);
    assert.equal(validateField("phone", "call me maybe"), undefined);
  });
});

describe("validateContact", () => {
  test("all empty gives three errors and none for phone", () => {
    assert.deepEqual(validateContact({ name: "", email: "", phone: "", message: "" }), {
      name: EMPTY_MESSAGE,
      email: EMPTY_MESSAGE,
      message: EMPTY_MESSAGE,
    });
  });

  test("all valid gives no errors", () => {
    assert.deepEqual(
      validateContact({ name: "Rose", email: "rose@example.com", phone: "", message: "Hi" }),
      {},
    );
  });

  test("only a bad email gives one error", () => {
    assert.deepEqual(
      validateContact({ name: "Rose", email: "rose@example", phone: "", message: "Hi" }),
      { email: INVALID_EMAIL_MESSAGE },
    );
  });
});

describe("readContactValues", () => {
  test("reads the four fields and ignores others", () => {
    const formData = new FormData();
    formData.set("name", "Rose");
    formData.set("email", "rose@example.com");
    formData.set("phone", "123");
    formData.set("message", "Hi");
    formData.set("extra", "ignored");

    assert.deepEqual(readContactValues(formData), {
      name: "Rose",
      email: "rose@example.com",
      phone: "123",
      message: "Hi",
    });
  });

  test("missing fields and file values become empty strings", () => {
    const formData = new FormData();
    formData.set("name", new Blob(["x"]), "file.txt");

    assert.deepEqual(readContactValues(formData), { name: "", email: "", phone: "", message: "" });
  });

  test("over-long values are cut to the maximum length", () => {
    const formData = new FormData();
    for (const [field, max] of Object.entries(CONTACT_MAX_LENGTH)) {
      formData.set(field, "a".repeat(max + 50));
    }

    const values = readContactValues(formData);
    for (const [field, max] of Object.entries(CONTACT_MAX_LENGTH)) {
      assert.equal(values[field as keyof typeof values].length, max, field);
    }
  });
});
