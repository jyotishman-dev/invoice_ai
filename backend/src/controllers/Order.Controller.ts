import type { Request, Response } from "express";
import { OrderService } from "../service/order.service";

const orderService = new OrderService();

export class OrdersController {

    async createOrder(req: Request, res: Response) {
        try {
            const order = await orderService.createOrder(req.body);

            return res.status(201).json({
                success: true,
                message: "Order Created Successfully",
                data: order
            });

        } catch (error) {
            return res.status(400).json({
                success: false,
                message: (error as Error).message
            });
        }
    }

    async getAllOrders(req: Request, res: Response) {
        try {
            const data = await orderService.getOrders();

            return res.status(200).json({
                success: true,
                data
            });

        } catch (error) {
            return res.status(500).json({
                success: false,
                message: "Failed to fetch orders"
            });
        }
    }

    async getOrderById(req: Request, res: Response) {
        try {
            const id = req.params.id;

        if (typeof id !== "string") {
            return res.status(400).json({
                success: false,
                message: "Invalid Order ID"
            });
        }
            const data = await orderService.getOrder(id);

            return res.status(200).json({
                success: true,
                data
            });

        } catch (error) {
            return res.status(404).json({
                success: false,
                message: (error as Error).message
            });
        }
    }
}