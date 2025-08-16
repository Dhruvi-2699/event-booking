import Redis from 'ioredis';
import twilio from 'twilio';
import { z } from 'zod';

// Initialize Redis client
const redis = new Redis(process.env.REDIS_URL || 'redis://localhost:6379');

// Initialize Twilio client
const twilioClient = twilio(
  process.env.TWILIO_ACCOUNT_SID,
  process.env.TWILIO_AUTH_TOKEN
);

// Validation schemas
const phoneSchema = z.string().regex(/^\+?[1-9]\d{1,14}$/);

export class OTPService {
  private static OTP_EXPIRY = 300; // 5 minutes in seconds
  private static OTP_LENGTH = 6;

  // Generate a random OTP
  private static generateOTP(): string {
    return Math.floor(100000 + Math.random() * 900000).toString();
  }

  // Generate Redis key for phone number
  private static getRedisKey(phone: string): string {
    return `otp:${phone}`;
  }

  // Send OTP via Twilio
  private static async sendSMS(phone: string, otp: string): Promise<void> {
    try {
      await twilioClient.messages.create({
        body: `Your OTP for Event Booking is: ${otp}. Valid for 5 minutes.`,
        to: phone,
        from: process.env.TWILIO_PHONE_NUMBER,
      });
    } catch (error) {
      console.error('Error sending SMS:', error);
      throw new Error('Failed to send OTP');
    }
  }

  // Generate and send OTP
  public static async sendOTP(phone: string): Promise<{ success: boolean; message: string }> {
    try {
      // Validate phone number
      phoneSchema.parse(phone);

      // Generate OTP
      const otp = this.generateOTP();

      // Store OTP in Redis with expiry
      await redis.set(
        this.getRedisKey(phone),
        otp,
        'EX',
        this.OTP_EXPIRY
      );

      // Send OTP via SMS
      await this.sendSMS(phone, otp);

      return {
        success: true,
        message: 'OTP sent successfully',
      };
    } catch (error) {
      if (error instanceof z.ZodError) {
        return {
          success: false,
          message: 'Invalid phone number format',
        };
      }
      return {
        success: false,
        message: 'Failed to send OTP',
      };
    }
  }

  // Verify OTP
  public static async verifyOTP(phone: string, otp: string): Promise<{ success: boolean; message: string }> {
    try {
      // Validate phone number
      phoneSchema.parse(phone);

      // Get stored OTP
      const storedOTP = await redis.get(this.getRedisKey(phone));

      if (!storedOTP) {
        return {
          success: false,
          message: 'OTP expired or not found',
        };
      }

      if (storedOTP !== otp) {
        return {
          success: false,
          message: 'Invalid OTP',
        };
      }

      // Delete OTP after successful verification
      await redis.del(this.getRedisKey(phone));

      return {
        success: true,
        message: 'OTP verified successfully',
      };
    } catch (error) {
      if (error instanceof z.ZodError) {
        return {
          success: false,
          message: 'Invalid phone number format',
        };
      }
      return {
        success: false,
        message: 'Failed to verify OTP',
      };
    }
  }
} 