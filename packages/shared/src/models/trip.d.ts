import { z } from 'zod';
export declare const TripSchema: z.ZodObject<{
    id: z.ZodString;
    destination: z.ZodString;
    departureDate: z.ZodString;
    jastipFee: z.ZodNumber;
    isCompleted: z.ZodDefault<z.ZodBoolean>;
}, "strip", z.ZodTypeAny, {
    id: string;
    destination: string;
    departureDate: string;
    jastipFee: number;
    isCompleted: boolean;
}, {
    id: string;
    destination: string;
    departureDate: string;
    jastipFee: number;
    isCompleted?: boolean | undefined;
}>;
export type Trip = z.infer<typeof TripSchema>;
export declare const CreateTripSchema: z.ZodObject<Omit<{
    id: z.ZodString;
    destination: z.ZodString;
    departureDate: z.ZodString;
    jastipFee: z.ZodNumber;
    isCompleted: z.ZodDefault<z.ZodBoolean>;
}, "id">, "strip", z.ZodTypeAny, {
    destination: string;
    departureDate: string;
    jastipFee: number;
    isCompleted: boolean;
}, {
    destination: string;
    departureDate: string;
    jastipFee: number;
    isCompleted?: boolean | undefined;
}>;
export type CreateTripInput = z.infer<typeof CreateTripSchema>;
//# sourceMappingURL=trip.d.ts.map