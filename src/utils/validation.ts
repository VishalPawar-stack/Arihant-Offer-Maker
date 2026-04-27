import { z } from 'zod';

// ---------------------------------------------------------------------------
// Offer creation form schema (mirrors create_offer/code.html fields)
// ---------------------------------------------------------------------------
export const createOfferSchema = z
  .object({
    title: z.string().min(3, 'Offer title must be at least 3 characters'),
    category: z.string().min(1, 'Please select a category'),
    productName: z.string().min(2, 'Product name is required'),
    originalPrice: z
      .number({ invalid_type_error: 'Enter a valid original price' })
      .positive('Original price must be greater than 0'),
    offerPrice: z
      .number({ invalid_type_error: 'Enter a valid offer price' })
      .positive('Offer price must be greater than 0'),
    description: z.string().max(500, 'Description must be under 500 characters').optional(),
    validFrom: z.string().min(1, 'Start date is required'),
    validUntil: z.string().min(1, 'End date is required'),
  })
  .refine((data) => data.offerPrice < data.originalPrice, {
    message: 'Offer price must be lower than original price',
    path: ['offerPrice'],
  });

export type CreateOfferFormData = z.infer<typeof createOfferSchema>;

// ---------------------------------------------------------------------------
// Login form schema
// ---------------------------------------------------------------------------
export const loginSchema = z.object({
  mobile: z
    .string()
    .length(10, 'Enter a valid 10-digit mobile number')
    .regex(/^[6-9]\d{9}$/, 'Enter a valid Indian mobile number'),
});

export const otpSchema = z.object({
  otp: z
    .string()
    .length(4, 'OTP must be 4 digits')
    .regex(/^\d{4}$/, 'OTP must be numeric'),
});

export type LoginFormData = z.infer<typeof loginSchema>;
export type OtpFormData = z.infer<typeof otpSchema>;
