import { Router } from 'express';
import { OTPService } from '../services/otp';

export const otpRouter = Router();

// Send OTP
otpRouter.post('/send', async (req, res) => {
  const { phone } = req.body;

  if (!phone) {
    return res.status(400).json({
      success: false,
      message: 'Phone number is required',
    });
  }

  try {
    const result = await OTPService.sendOTP(phone);
    res.json(result);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to send OTP',
    });
  }
});

// Verify OTP
otpRouter.post('/verify', async (req, res) => {
  const { phone, otp } = req.body;

  if (!phone || !otp) {
    return res.status(400).json({
      success: false,
      message: 'Phone number and OTP are required',
    });
  }

  try {
    const result = await OTPService.verifyOTP(phone, otp);
    res.json(result);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to verify OTP',
    });
  }
}); 