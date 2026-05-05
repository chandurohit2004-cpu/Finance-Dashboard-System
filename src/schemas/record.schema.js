import { z } from 'zod';

export const RecordCreateSchema = z.object({
  body: z.object({
    amount: z.number({
      required_error: 'Amount is required',
      invalid_type_error: 'Amount must be a number',
    }).positive('Amount must be positive'),
    type: z.enum(['INCOME', 'EXPENSE'], {
      required_error: 'Type is required',
    }),
    category: z.string({
      required_error: 'Category is required',
    }),
    date: z.string().datetime({
      message: 'Date must be a valid ISO 8601 string',
    }),
    notes: z.string().optional(),
  }),
});

export const RecordUpdateSchema = z.object({
  body: z.object({
    amount: z.number().positive().optional(),
    type: z.enum(['INCOME', 'EXPENSE']).optional(),
    category: z.string().optional(),
    date: z.string().datetime().optional(),
    notes: z.string().optional(),
  }),
});
