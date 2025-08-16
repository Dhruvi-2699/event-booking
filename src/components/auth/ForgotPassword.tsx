import React, { FC, useState } from "react";
import { FaEnvelope, FaKey } from "react-icons/fa";
import IconInput from "../common/IconInput";
import PasswordInput from "../common/PasswordInput";

interface ForgotPasswordState {
  email: string;
  otp: string;
  newPassword: string;
  confirmPassword: string;
}

const ForgotPassword: FC = () => {
  const [step, setStep] = useState<"email" | "otp" | "newPassword">("email");
  const [formData, setFormData] = useState<ForgotPasswordState>({
    email: "",
    otp: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [errors, setErrors] = useState<Partial<ForgotPasswordState>>({});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    // Clear error when user starts typing
    if (errors[name as keyof ForgotPasswordState]) {
      setErrors((prev) => ({
        ...prev,
        [name]: undefined,
      }));
    }
  };

  const validateEmail = () => {
    const newErrors: Partial<ForgotPasswordState> = {};
    if (!formData.email) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Email is invalid";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateOTP = () => {
    const newErrors: Partial<ForgotPasswordState> = {};
    if (!formData.otp) {
      newErrors.otp = "OTP is required";
    } else if (formData.otp.length !== 6) {
      newErrors.otp = "OTP must be 6 digits";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateNewPassword = () => {
    const newErrors: Partial<ForgotPasswordState> = {};
    if (!formData.newPassword) {
      newErrors.newPassword = "New password is required";
    } else if (formData.newPassword.length < 6) {
      newErrors.newPassword = "Password must be at least 6 characters";
    }
    if (formData.newPassword !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    switch (step) {
      case "email":
        if (validateEmail()) {
          // TODO: Send OTP to email
          console.log("Sending OTP to:", formData.email);
          setStep("otp");
        }
        break;
      case "otp":
        if (validateOTP()) {
          // TODO: Verify OTP
          console.log("Verifying OTP:", formData.otp);
          setStep("newPassword");
        }
        break;
      case "newPassword":
        if (validateNewPassword()) {
          // TODO: Reset password
          console.log("Resetting password:", formData.newPassword);
          // Redirect to login after success
        }
        break;
    }
  };

  const renderEmailStep = () => (
    <IconInput
      id="email"
      name="email"
      type="email"
      placeholder="Email address"
      value={formData.email}
      onChange={handleChange}
      Icon={FaEnvelope}
      error={errors.email}
      autoComplete="email"
      className="rounded-md"
    />
  );

  const renderOTPStep = () => (
    <div>
      <IconInput
        id="otp"
        name="otp"
        type="text"
        placeholder="Enter 6-digit OTP"
        value={formData.otp}
        onChange={handleChange}
        Icon={FaKey}
        error={errors.otp}
        pattern="[0-9]{6}"
        title="Please enter a valid 6-digit OTP"
        maxLength={6}
        className="rounded-md"
      />
      <p className="mt-2 text-sm text-gray-600">
        OTP has been sent to {formData.email}
      </p>
    </div>
  );

  const renderNewPasswordStep = () => (
    <div className="space-y-4">
      <PasswordInput
        id="newPassword"
        name="newPassword"
        placeholder="New Password"
        value={formData.newPassword}
        onChange={handleChange}
        error={errors.newPassword}
        autoComplete="new-password"
        className="rounded-md"
      />
      <PasswordInput
        id="confirmPassword"
        name="confirmPassword"
        placeholder="Confirm New Password"
        value={formData.confirmPassword}
        onChange={handleChange}
        error={errors.confirmPassword}
        autoComplete="new-password"
        className="rounded-md"
      />
    </div>
  );

  const getStepContent = () => {
    switch (step) {
      case "email":
        return renderEmailStep();
      case "otp":
        return renderOTPStep();
      case "newPassword":
        return renderNewPasswordStep();
      default:
        return null;
    }
  };

  const getStepButton = () => {
    switch (step) {
      case "email":
        return "Send OTP";
      case "otp":
        return "Verify OTP";
      case "newPassword":
        return "Reset Password";
      default:
        return "Next";
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
            Reset your password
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
        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          {getStepContent()}
          <div>
            <button
              type="submit"
              className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
            >
              {getStepButton()}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ForgotPassword;
