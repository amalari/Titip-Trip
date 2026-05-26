import { z } from 'zod';

export const TripSchema = z.object({
  id: z.string().uuid(),
  destination: z.string().min(2, "Destination name too short"),
  departureDate: z.string().datetime(),
  jastipFee: z.number().nonnegative(),
  isCompleted: z.boolean().default(false),
});

export type Trip = z.infer<typeof TripSchema>;

export const CreateTripSchema = TripSchema.omit({ id: true });
export type CreateTripInput = z.infer<typeof CreateTripSchema>;
