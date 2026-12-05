// server/controllers/authController.js

// Handles signup, login, session revalidation (/me), logout, and password flows.
// Issues and clears httpOnly JWT session cookies alongside JSON auth responses.

import {
  signupUser,
  loginUser,
  getAuthenticatedUser,
} from "../services/authService.js";
import {
  verifySignupOtp,
  resendSignupOtp,
} from "../services/signupOtpService.js";
import {
  changeUserPassword,
  requestPasswordResetOtp,
  resetPasswordWithOtp,
} from "../services/passwordService.js";
import { authenticateWithGoogle } from "../services/googleAuthService.js";
import { listDemoPersonas, loginDemoPersona } from "../services/demoService.js";
import { createGuestSession } from "../services/guestService.js";
import { checkGuestUploadAllowance } from "../middlewares/guestQuotaGuard.js";
import { clearAuthCookie, setAuthCookie } from "../utils/authCookie.js";

// Handle user registration requests and issue an httpOnly session cookie.
export async function signup(req, res) {
  try {
    const { name, username, email, password } = req.body;

    // Create the account through the auth service.
    const result = await signupUser({
      name,
      username,
      email,
      password,
    });

    if (result.token) {
      setAuthCookie(req, res, result.token);
    }

    return res.status(201).json(result);
  } catch (error) {
    console.error("Signup error:", error);

    return res.status(error.status || 500).json({
      message:
        error.status === 400 || error.status === 503
          ? error.message
          : "Signup failed",
    });
  }
}

// Verify a 6-digit signup OTP and issue an httpOnly session cookie.
export async function verifyEmail(req, res) {
  try {
    const { email, otp } = req.body;
    const result = await verifySignupOtp({ email, otp });

    if (result.error) {
      return res.status(result.status).json({ message: result.error });
    }

    setAuthCookie(req, res, result.token);

    return res.json(result);
  } catch (error) {
    console.error("Email verification error:", error);

    return res.status(500).json({
      message: "Email verification failed",
    });
  }
}

// Resend a fresh 6-digit signup verification OTP to an unverified email.
export async function resendVerificationOtp(req, res) {
  try {
    const { email } = req.body;
    const result = await resendSignupOtp(email);

    return res.json(result);
  } catch (error) {
    console.error("Resend verification OTP error:", error);

    return res.status(error.status || 500).json({
      message:
        error.status === 503
          ? error.message
          : "Failed to resend verification code",
    });
  }
}

// Handle user login requests and issue an httpOnly session cookie.
export async function login(req, res) {
  try {
    const { identifier, password } = req.body;

    // Authenticate the supplied credentials.
    const result = await loginUser({
      identifier,
      password,
    });

    if (result.error) {
      return res.status(result.status).json({
        message: result.error,
      });
    }

    setAuthCookie(req, res, result.token);

    return res.json(result);
  } catch (error) {
    console.error("Login error:", error);

    return res.status(500).json({
      message: "Login failed",
    });
  }
}

// Return the currently authenticated user profile for session hydration.
export async function getMe(req, res) {
  try {
    const user = await getAuthenticatedUser(req.userId);

    if (!user) {
      clearAuthCookie(req, res);

      return res.status(401).json({
        message: "Session expired or user not found",
      });
    }

    return res.json({ user });
  } catch (error) {
    console.error("Session verification error:", error);

    return res.status(500).json({
      message: "Failed to verify session",
    });
  }
}

// Clear the httpOnly session cookie to terminate the browser session.
export function logout(req, res) {
  clearAuthCookie(req, res);

  return res.json({
    message: "Logged out successfully",
  });
}

// Update the authenticated user's password after verifying current credentials.
export async function changePassword(req, res) {
  try {
    const { currentPassword, newPassword } = req.body;
    const result = await changeUserPassword(req.userId, {
      currentPassword,
      newPassword,
    });

    if (result.error) {
      return res.status(result.status).json({ message: result.error });
    }

    return res.json(result);
  } catch (error) {
    console.error("Change password error:", error);

    return res.status(500).json({
      message: "Failed to update password",
    });
  }
}

// Generate and send a 6-digit password reset OTP email.
export async function forgotPassword(req, res) {
  try {
    const { email } = req.body;
    const result = await requestPasswordResetOtp(email);

    if (result.error) {
      return res.status(result.status).json({ message: result.error });
    }

    return res.json(result);
  } catch (error) {
    console.error("Forgot password error:", error);

    return res.status(500).json({
      message: "Failed to process password reset request",
    });
  }
}

// Provision a 2-hour writable guest session with an httpOnly session cookie.
export async function guestLogin(req, res) {
  try {
    const result = await createGuestSession();

    if (result.error) {
      return res.status(result.status).json({ message: result.error });
    }

    setAuthCookie(req, res, result.token, { maxAge: result.maxAge });

    return res.status(201).json({
      token: result.token,
      user: result.user,
    });
  } catch (error) {
    console.error("Guest session creation error:", error);

    return res.status(500).json({
      message: "Failed to start guest session",
    });
  }
}

// Check remaining Cloudinary upload quota before a guest uploads an image.
export async function getGuestUploadAllowance(req, res) {
  try {
    const result = await checkGuestUploadAllowance(req.userId);

    if (result.error) {
      return res.status(result.status).json({ message: result.error });
    }

    return res.json(result);
  } catch (error) {
    console.error("Guest upload allowance check error:", error);

    return res.status(500).json({
      message: "Failed to check upload allowance",
    });
  }
}

// Return public metadata for the seeded read-only demo personas.
export function getDemoPersonas(_req, res) {
  return res.json({ personas: listDemoPersonas() });
}

// Authenticate a visitor into a selected read-only demo persona.
export async function demoLogin(req, res) {
  try {
    const { personaKey } = req.body;
    const result = await loginDemoPersona(personaKey);

    if (result.error) {
      return res.status(result.status).json({ message: result.error });
    }

    setAuthCookie(req, res, result.token);

    return res.json(result);
  } catch (error) {
    console.error("Demo login error:", error);

    return res.status(500).json({
      message: "Demo login failed",
    });
  }
}

// Verify a Google ID token and issue an httpOnly session cookie.
export async function googleLogin(req, res) {
  try {
    const { credential } = req.body;
    const result = await authenticateWithGoogle(credential);

    if (result.error) {
      return res.status(result.status).json({ message: result.error });
    }

    setAuthCookie(req, res, result.token);

    return res.json(result);
  } catch (error) {
    console.error("Google login error:", error);

    return res.status(500).json({
      message: "Google login failed",
    });
  }
}

// Verify a 6-digit password reset OTP and apply the new password.
export async function resetPassword(req, res) {
  try {
    const { email, otp, newPassword } = req.body;
    const result = await resetPasswordWithOtp({
      email,
      otp,
      newPassword,
    });

    if (result.error) {
      return res.status(result.status).json({ message: result.error });
    }

    return res.json(result);
  } catch (error) {
    console.error("Reset password error:", error);

    return res.status(500).json({
      message: "Failed to reset password",
    });
  }
}
