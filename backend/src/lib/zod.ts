import { z } from "zod";

export const OrderSchema = z.object({
    customer_name: z.string().optional(),

    items: z.string(),

    amount: z.number().positive(),

    status: z.enum([
        "shipped",
        "pending",
        "delivered",
        "processing"
    ])
});

export type CreateOrderDTO = z.infer<typeof OrderSchema>;