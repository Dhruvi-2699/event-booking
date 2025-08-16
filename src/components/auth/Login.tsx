import React, { FC, useState } from "react";
import { FaEnvelope, FaGoogle, FaPhone, FaKey } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import IconInput from "../common/IconInput";
import PasswordInput from "../common/PasswordInput";

interface LoginFormData {
  emailOrPhone: string;
  otp?: string;
  password: string;
}

const Login: FC = () => {
  const navigate = useNavigate();
  const [loginMethod, setLoginMethod] = useState<"email" | "phone">("phone");
  const [step, setStep] = useState<"input" | "otp" | "password">("input");
  const [formData, setFormData] = useState<LoginFormData>({
    emailOrPhone: "",
    otp: "",
    password: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (loginMethod === "phone") {
      if (step === "input") {
        // TODO: Send OTP to phone number
        console.log("Sending OTP to:", formData.emailOrPhone);
        setStep("otp");
      } else if (step === "otp") {
        // TODO: Verify OTP
        console.log("Verifying OTP:", formData.otp);
        setStep("password");
      } else {
        // Final step - verify password and login
        console.log("Login attempt with phone:", formData);
        navigate("/");
      }
    } else {
      // Email login - direct password verification
      console.log("Login attempt with email:", formData);
      navigate("/");
    }
  };

  const handleGoogleLogin = () => {
    // TODO: Implement Google login
    console.log("Google login clicked");
    navigate("/");
  };

  const toggleLoginMethod = () => {
    setLoginMethod((prev) => (prev === "email" ? "phone" : "email"));
    setStep("input");
    setFormData({
      emailOrPhone: "",
      otp: "",
      password: "",
    });
  };

  const renderInputField = () => {
    if (loginMethod === "phone") {
      if (step === "input") {
        return (
          <IconInput
            id="emailOrPhone"
            name="emailOrPhone"
            type="tel"
            placeholder="Phone number"
            value={formData.emailOrPhone}
            onChange={handleChange}
            Icon={FaPhone}
            autoComplete="tel"
            pattern="[0-9]{10}"
            title="Please enter a valid 10-digit phone number"
            className="rounded-md"
          />
        );
      } else if (step === "otp") {
        return (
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
              OTP sent to {formData.emailOrPhone}
            </p>
          </div>
        );
      }
    } else {
      return (
        <IconInput
          id="emailOrPhone"
          name="emailOrPhone"
          type="email"
          placeholder="Email address"
          value={formData.emailOrPhone}
          onChange={handleChange}
          Icon={FaEnvelope}
          autoComplete="email"
          className="rounded-md"
        />
      );
    }
  };

  const renderPasswordField = () => {
    if (
      loginMethod === "email" ||
      (loginMethod === "phone" && step === "password")
    ) {
      return (
        <PasswordInput
          id="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
          className="mt-4 rounded-md"
        />
      );
    }
    return null;
  };

  const getButtonText = () => {
    if (loginMethod === "phone") {
      if (step === "input") return "Send OTP";
      if (step === "otp") return "Verify OTP";
      return "Sign in";
    }
    return "Sign in";
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
            Sign in to your account
          </h2>
          <p className="mt-2 text-center text-sm text-gray-600">
            Or{" "}
            <a
              href="/signup"
              className="font-medium text-primary-600 hover:text-primary-500"
            >
              create a new account
            </a>
          </p>
        </div>
        <div className="flex justify-center space-x-4 mb-4">
          <button
            type="button"
            onClick={toggleLoginMethod}
            className={`px-4 py-2 rounded-lg transition-colors ${
              loginMethod === "phone"
                ? "bg-primary-600 text-white"
                : "bg-gray-200 text-gray-700"
            }`}
          >
            Phone
          </button>
          <button
            type="button"
            onClick={toggleLoginMethod}
            className={`px-4 py-2 rounded-lg transition-colors ${
              loginMethod === "email"
                ? "bg-primary-600 text-white"
                : "bg-gray-200 text-gray-700"
            }`}
          >
            Email
          </button>
        </div>
        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div className="space-y-4">
            {renderInputField()}
            {renderPasswordField()}
          </div>

          {(loginMethod === "email" || step === "password") && (
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <input
                  id="remember-me"
                  name="remember-me"
                  type="checkbox"
                  className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                />
                <label
                  htmlFor="remember-me"
                  className="ml-2 block text-sm text-gray-900"
                >
                  Remember me
                </label>
              </div>

              <div className="text-sm">
                <a
                  href="/forgot-password"
                  className="font-medium text-primary-600 hover:text-primary-500"
                >
                  Forgot your password?
                </a>
              </div>
            </div>
          )}

          <div>
            <button
              type="submit"
              className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
            >
              {getButtonText()}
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
                onClick={handleGoogleLogin}
                className="w-full flex items-center justify-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
              >
                <FaGoogle className="h-5 w-5 text-red-500 mr-2" />
                Sign in with Google
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;
