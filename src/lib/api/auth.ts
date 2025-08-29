// // src/lib/api/auth.ts

// import { apiClient } from ".";
// import {
//   UserRead,
//   LoginRequest,
//   Token,
//   OTPLoginSendRequest,
//   OTPResponse,
//   OTPLoginVerifyRequest,
//   TokenResponse,
// } from "@/types/api";

// /**
//  * Logs a user in to get an access token using a password.
//  * After a successful login, it stores the token in localStorage.
//  * @param data The user's phone and password.
//  * @returns A promise resolving to the token data.
//  */
// export const login = async (data: LoginRequest): Promise<Token> => {
//   const tokenData = await apiClient<Token>("/api/v1/auth/login", { //
//     method: "POST",
//     body: JSON.stringify(data),
//   });

//   // Store the token for future requests
//   if (tokenData.access_token) {
//     localStorage.setItem("accessToken", tokenData.access_token);
//   }

//   return tokenData;
// };

// /**
//  * Fetches the profile of the currently authenticated user.
//  * @returns A promise resolving to the user's profile data.
//  */
// export const getMe = (): Promise<UserRead> => {
//   return apiClient<UserRead>("/api/v1/auth/me", { //
//     method: "GET",
//   });
// };

// /**
//  * Send an OTP to a phone number for login.
//  * @param data The phone number to send the OTP to.
//  * @returns A promise resolving to the OTP response message.
//  */
// export const sendLoginOtp = (data: OTPLoginSendRequest): Promise<OTPResponse> => {
//   return apiClient<OTPResponse>("/api/v1/auth/login/send-otp", { //
//     method: "POST",
//     body: JSON.stringify(data),
//   });
// };

// /**
//  * Verify an OTP code to log in and get an access token.
//  * After successful verification, it stores the token in localStorage.
//  * @param data The phone number and OTP code.
//  * @returns A promise resolving to the token and user data.
//  */
// export const verifyLoginOtp = async (data: OTPLoginVerifyRequest): Promise<TokenResponse> => {
//   const tokenData = await apiClient<TokenResponse>("/api/v1/auth/login/verify-otp", { //
//     method: "POST",
//     body: JSON.stringify(data),
//   });

//   // Store the token for future requests
//   if (tokenData.access_token) {
//     localStorage.setItem("accessToken", tokenData.access_token);
//   }

//   return tokenData;
// };

import { apiClient } from ".";
import {
  UserRead,
  LoginRequest,
  Token,
  OTPLoginSendRequest,
  OTPResponse,
  OTPLoginVerifyRequest,
  TokenResponse,
} from "@/types/api";

/**
 * Logs a user in to get an access token using a password.
 * After a successful login, it stores the token in localStorage.
 * @param data The user's phone and password.
 * @returns A promise resolving to the token data.
 */
export const login = async (data: LoginRequest): Promise<Token> => {
  const tokenData = await apiClient<Token>("/api/v1/auth/login", {
    method: "POST",
    body: JSON.stringify(data),
  });

  // Store the token for future requests
  if (tokenData.access_token) {
    localStorage.setItem("accessToken", tokenData.access_token);
  }

  return tokenData;
};

/**
 * Fetches the profile of the currently authenticated user.
 * @returns A promise resolving to the user's profile data.
 */
export const getMe = (): Promise<UserRead> => {
  return apiClient<UserRead>("/api/v1/auth/me", {
    method: "GET",
  });
};

/**
 * Send an OTP to a phone number for login.
 * @param data The phone number to send the OTP to.
 * @returns A promise resolving to the OTP response message.
 */
export const sendLoginOtp = (data: OTPLoginSendRequest): Promise<OTPResponse> => {
  return apiClient<OTPResponse>("/api/v1/auth/login/send-otp", {
    method: "POST",
    body: JSON.stringify(data),
  });
};

/**
 * Verify an OTP code to log in and get an access token.
 * After successful verification, it stores the token in localStorage.
 * @param data The phone number and OTP code.
 * @returns A promise resolving to the token and user data.
 */
export const verifyLoginOtp = async (data: OTPLoginVerifyRequest): Promise<TokenResponse> => {
  const tokenData = await apiClient<TokenResponse>("/api/v1/auth/login/verify-otp", {
    method: "POST",
    body: JSON.stringify(data),
  });

  // Store the token for future requests
  if (tokenData.access_token) {
    localStorage.setItem("accessToken", tokenData.access_token);
  }

  return tokenData;
};

/**
 * Logs the user out by removing their session token from local storage.
 */
export const logout = (): void => {
  localStorage.removeItem("accessToken");
};
