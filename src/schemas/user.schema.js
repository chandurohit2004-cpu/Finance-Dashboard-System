import { z } from 'zod';

export const UserSchema = z.object({
  body: z.object({
    username: z.string({
      required_error: 'Username is required',
    }).min(3, 'Username must be at least 3 characters'),
    role: z.enum(['VIEWER', 'ANALYST', 'ADMIN'], {
      required_error: 'Role is required',
    }),
  }),
});

export const UserStatusSchema = z.object({
  body: z.object({
    status: z.enum(['ACTIVE', 'INACTIVE']),
  }),
});
