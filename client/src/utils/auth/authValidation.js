// client/src/utils/auth/authValidation.js

// Provides authentication and password form normalization and client validation.
// Mirrors server-side Zod constraints for immediate inline feedback.

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const OTP_PATTERN = /^\d{6}$/;

function addError(errors, field, message) {
  if (!errors[field]) {
    errors[field] = message;
  }
}

export function validateSignupForm(values) {
  const normalized = {
    name: values?.name?.trim() || "",
    username: values?.username?.trim() || "",
    email: values?.email?.trim().toLowerCase() || "",
    password: values?.password ?? "",
  };

  const errors = {};

  if (!normalized.name) {
    addError(errors, "name", "Name is required.");
  } else if (normalized.name.length > 50) {
    addError(errors, "name", "Name cannot exceed 50 characters.");
  }

  if (!normalized.username) {
    addError(errors, "username", "Username is required.");
  } else if (normalized.username.length > 254) {
    addError(errors, "username", "Username cannot exceed 254 characters.");
  }

  if (!normalized.email) {
    addError(errors, "email", "Email is required.");
  } else if (normalized.email.length > 254) {
    addError(errors, "email", "Email address is too long.");
  } else if (!EMAIL_PATTERN.test(normalized.email)) {
    addError(errors, "email", "Please provide a valid email address.");
  }

  if (!normalized.password) {
    addError(errors, "password", "Password is required.");
  } else if (normalized.password.length < 8) {
    addError(
      errors,
      "password",
      "Password must be at least 8 characters long.",
    );
  }

  return { values: normalized, errors };
}

export function validateLoginForm(values) {
  const rawIdentifier = values?.identifier?.trim() || "";
  const isEmail = rawIdentifier.includes("@");

  const normalized = {
    identifier: isEmail ? rawIdentifier.toLowerCase() : rawIdentifier,
    password: values?.password ?? "",
  };

  const errors = {};

  if (!normalized.identifier) {
    addError(errors, "identifier", "Username or email is required.");
  } else if (normalized.identifier.length > 254) {
    addError(
      errors,
      "identifier",
      "Username or email cannot exceed 254 characters.",
    );
  } else if (isEmail && !EMAIL_PATTERN.test(normalized.identifier)) {
    addError(errors, "identifier", "Please provide a valid email address.");
  }

  if (!normalized.password) {
    addError(errors, "password", "Password is required.");
  }

  return { values: normalized, errors };
}

export function validateChangePasswordForm(values) {
  const normalized = {
    currentPassword: values?.currentPassword ?? "",
    newPassword: values?.newPassword ?? "",
    confirmPassword: values?.confirmPassword ?? "",
  };

  const errors = {};

  if (!normalized.currentPassword) {
    addError(errors, "currentPassword", "Current password is required.");
  }

  if (!normalized.newPassword) {
    addError(errors, "newPassword", "New password is required.");
  } else if (normalized.newPassword.length < 8) {
    addError(
      errors,
      "newPassword",
      "Password must be at least 8 characters long.",
    );
  } else if (normalized.newPassword.length > 128) {
    addError(errors, "newPassword", "Password cannot exceed 128 characters.");
  } else if (normalized.newPassword === normalized.currentPassword) {
    addError(
      errors,
      "newPassword",
      "New password must be different from your current password.",
    );
  }

  if (normalized.confirmPassword !== normalized.newPassword) {
    addError(errors, "confirmPassword", "Passwords do not match.");
  }

  return { values: normalized, errors };
}

export function validateForgotPasswordForm(values) {
  const normalized = {
    email: values?.email?.trim().toLowerCase() || "",
  };

  const errors = {};

  if (!normalized.email) {
    addError(errors, "email", "Email is required.");
  } else if (normalized.email.length > 254) {
    addError(errors, "email", "Email address is too long.");
  } else if (!EMAIL_PATTERN.test(normalized.email)) {
    addError(errors, "email", "Please provide a valid email address.");
  }

  return { values: normalized, errors };
}

export function validateResetPasswordForm(values) {
  const normalized = {
    email: values?.email?.trim().toLowerCase() || "",
    otp: values?.otp?.trim() || "",
    newPassword: values?.newPassword ?? "",
    confirmPassword: values?.confirmPassword ?? "",
  };

  const errors = {};

  if (!normalized.email || !EMAIL_PATTERN.test(normalized.email)) {
    addError(errors, "email", "Please provide a valid email address.");
  }

  if (!OTP_PATTERN.test(normalized.otp)) {
    addError(errors, "otp", "Reset code must be a 6-digit number.");
  }

  if (!normalized.newPassword) {
    addError(errors, "newPassword", "New password is required.");
  } else if (normalized.newPassword.length < 8) {
    addError(
      errors,
      "newPassword",
      "Password must be at least 8 characters long.",
    );
  } else if (normalized.newPassword.length > 128) {
    addError(errors, "newPassword", "Password cannot exceed 128 characters.");
  }

  if (normalized.confirmPassword !== normalized.newPassword) {
    addError(errors, "confirmPassword", "Passwords do not match.");
  }

  return { values: normalized, errors };
}
