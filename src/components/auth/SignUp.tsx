import React, { FC, useState } from "react";
import { FaEnvelope, FaUser, FaGoogle, FaPhone, FaKey } from "react-icons/fa";
import IconInput from "../common/IconInput";
import PasswordInput from "../common/PasswordInput";

interface SignUpFormData {
  name: string;
  phoneOrEmail: string;
  email: string; // New field for phone signup
  otp?: string;
  password: string;
  confirmPassword: string;
}

// Add API configuration
const API_URL = process.env.REACT_APP_API_URL || "http://localhost:5000/api";

const SignUp: FC = () => {
  const [signupMethod, setSignupMethod] = useState<"phone" | "email">("phone");
  const [step, setStep] = useState<"input" | "otp" | "password">("input");
  const [formData, setFormData] = useState<SignUpFormData>({
    name: "",
    phoneOrEmail: "",
    email: "", // Initialize new field
    otp: "",
    password: "",
    confirmPassword: "",
  });

  const [errors, setErrors] = useState<Partial<SignUpFormData>>({});
  const [isLoading, setIsLoading] = useState(false);

  const validateForm = () => {
    const newErrors: Partial<SignUpFormData> = {};

    if (!formData.name) newErrors.name = "Name is required";

    // Always validate email regardless of signup method
    if (!formData.email) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }

    if (signupMethod === "phone") {
      if (!formData.phoneOrEmail)
        newErrors.phoneOrEmail = "Phone number is required";
      else if (!/^[0-9]{10}$/.test(formData.phoneOrEmail)) {
        newErrors.phoneOrEmail = "Please enter a valid 10-digit phone number";
      }
    } else {
      if (!formData.phoneOrEmail) newErrors.phoneOrEmail = "Email is required";
      else if (!/\S+@\S+\.\S+/.test(formData.phoneOrEmail)) {
        newErrors.phoneOrEmail = "Email is invalid";
      }
    }

    if (step === "password") {
      if (!formData.password) newErrors.password = "Password is required";
      else if (formData.password.length < 6) {
        newErrors.password = "Password must be at least 6 characters";
      }

      if (formData.password !== formData.confirmPassword) {
        newErrors.confirmPassword = "Passwords do not match";
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const sendOTP = async (phone: string) => {
    try {
      setIsLoading(true);
      const response = await fetch(`${API_URL}/otp/send`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ phone }),
      });

      const data = await response.json();

      if (!data.success) {
        setErrors((prev) => ({
          ...prev,
          phoneOrEmail: data.message,
        }));
        return false;
      }

      return true;
    } catch (error) {
      setErrors((prev) => ({
        ...prev,
        phoneOrEmail: "Failed to send OTP. Please try again.",
      }));
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const verifyOTP = async (phone: string, otp: string) => {
    try {
      setIsLoading(true);
      const response = await fetch(`${API_URL}/otp/verify`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ phone, otp }),
      });

      const data = await response.json();

      if (!data.success) {
        setErrors((prev) => ({
          ...prev,
          otp: data.message,
        }));
        return false;
      }

      return true;
    } catch (error) {
      setErrors((prev) => ({
        ...prev,
        otp: "Failed to verify OTP. Please try again.",
      }));
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    // Clear error when user starts typing
    if (errors[name as keyof SignUpFormData]) {
      setErrors((prev) => ({
        ...prev,
        [name]: undefined,
      }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      if (signupMethod === "phone") {
        if (step === "input") {
          // Format phone number to E.164 format for Twilio
          const formattedPhone = `+91${formData.phoneOrEmail}`; // Assuming Indian numbers
          const success = await sendOTP(formattedPhone);
          if (success) {
            setStep("otp");
          }
        } else if (step === "otp") {
          const formattedPhone = `+91${formData.phoneOrEmail}`;
          const success = await verifyOTP(formattedPhone, formData.otp || "");
          if (success) {
            setStep("password");
          }
        } else {
          // Final step - create account
          console.log("Creating account:", formData);
        }
      } else {
        // Email signup - direct to password step
        console.log("Creating account:", formData);
      }
    }
  };

  const handleGoogleSignUp = () => {
    // TODO: Implement Google sign up
    console.log("Google sign up clicked");
  };

  const toggleSignupMethod = () => {
    setSignupMethod((prev) => (prev === "email" ? "phone" : "email"));
    setStep("input");
    setFormData((prev) => ({
      ...prev,
      phoneOrEmail: "",
      otp: "",
    }));
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
            Create your account
          </h2>
          <p className="mt-2 text-center text-sm text-gray-600">
            Or{" "}
            <a
              href="/login"
              className="font-medium text-primary-600 hover:text-primary-500"
            >
              sign in to your account
            </a>
          </p>
        </div>

        <div className="flex justify-center space-x-4 mb-4">
          <button
            type="button"
            onClick={toggleSignupMethod}
            className={`px-4 py-2 rounded-lg transition-colors ${
              signupMethod === "phone"
                ? "bg-primary-600 text-white"
                : "bg-gray-200 text-gray-700"
            }`}
          >
            Phone
          </button>
          <button
            type="button"
            onClick={toggleSignupMethod}
            className={`px-4 py-2 rounded-lg transition-colors ${
              signupMethod === "email"
                ? "bg-primary-600 text-white"
                : "bg-gray-200 text-gray-700"
            }`}
          >
            Email
          </button>
        </div>

        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div className="rounded-md shadow-sm space-y-4">
            <IconInput
              id="name"
              name="name"
              type="text"
              placeholder="Full Name"
              value={formData.name}
              onChange={handleChange}
              Icon={FaUser}
              error={errors.name}
              className="rounded-md"
            />

            <IconInput
              id="email"
              name="email"
              type="email"
              placeholder="Email address"
              value={formData.email}
              onChange={handleChange}
              Icon={FaEnvelope}
              error={errors.email}
              className="rounded-md"
            />

            {signupMethod === "phone" ? (
              step === "input" ? (
                <IconInput
                  id="phoneOrEmail"
                  name="phoneOrEmail"
                  type="tel"
                  placeholder="Phone number"
                  value={formData.phoneOrEmail}
                  onChange={handleChange}
                  Icon={FaPhone}
                  error={errors.phoneOrEmail}
                  pattern="[0-9]{10}"
                  title="Please enter a valid 10-digit phone number"
                  className="rounded-md"
                />
              ) : step === "otp" ? (
                <div>
                  <IconInput
                    id="otp"
                    name="otp"
                    type="text"
                    placeholder="Enter 6-digit OTP"
                    value={formData.otp || ""}
                    onChange={handleChange}
                    Icon={FaKey}
                    pattern="[0-9]{6}"
                    title="Please enter a valid 6-digit OTP"
                    maxLength={6}
                    className="rounded-md"
                  />
                  <p className="mt-2 text-sm text-gray-600">
                    OTP sent to {formData.phoneOrEmail}
                  </p>
                </div>
              ) : (
                // Password step for phone signup
                <>
                  <PasswordInput
                    id="password"
                    name="password"
                    placeholder="Password"
                    value={formData.password}
                    onChange={handleChange}
                    error={errors.password}
                    autoComplete="new-password"
                    className="rounded-md"
                  />
                  <PasswordInput
                    id="confirmPassword"
                    name="confirmPassword"
                    placeholder="Confirm Password"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    error={errors.confirmPassword}
                    autoComplete="new-password"
                    className="rounded-md"
                  />
                </>
              )
            ) : (
              // Email signup
              <>
                <IconInput
                  id="phoneOrEmail"
                  name="phoneOrEmail"
                  type="email"
                  placeholder="Email address"
                  value={formData.phoneOrEmail}
                  onChange={handleChange}
                  Icon={FaEnvelope}
                  error={errors.phoneOrEmail}
                  className="rounded-md"
                />
                {step === "password" && (
                  <>
                    <PasswordInput
                      id="password"
                      name="password"
                      placeholder="Password"
                      value={formData.password}
                      onChange={handleChange}
                      error={errors.password}
                      autoComplete="new-password"
                      className="rounded-md"
                    />
                    <PasswordInput
                      id="confirmPassword"
                      name="confirmPassword"
                      placeholder="Confirm Password"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      error={errors.confirmPassword}
                      autoComplete="new-password"
                      className="rounded-md"
                    />
                  </>
                )}
              </>
            )}
          </div>

          <div>
            <button
              type="submit"
              disabled={isLoading}
              className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 disabled:bg-gray-400"
            >
              {isLoading ? (
                <span>Loading...</span>
              ) : signupMethod === "phone" ? (
                step === "input" ? (
                  "Send OTP"
                ) : step === "otp" ? (
                  "Verify OTP"
                ) : (
                  "Sign up"
                )
              ) : (
                "Sign up"
              )}
            </button>
          </div>

          <div className="mt-6">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-300"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-gray-50 text-gray-500">
                  Or continue with
                </span>
              </div>
            </div>

            <div className="mt-6">
              <button
                type="button"
                onClick={handleGoogleSignUp}
                className="w-full flex items-center justify-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
              >
                <FaGoogle className="h-5 w-5 text-red-500 mr-2" />
                Sign up with Google
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SignUp;
