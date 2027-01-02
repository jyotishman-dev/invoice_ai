import prisma from "../config/prisma";
import { OrderSchema, type CreateOrderDTO } from "../lib/zod";
import { OrderRepository } from "../repository/order.repository";


const orderRepository = new OrderRepository

export class OrderService {

    async getOrders(){
        return orderRepository.findAllOrders
    }

    async getOrder(id :string){
       const order =  orderRepository.findOrderbyId(id)

       if(!order){
        throw new Error('No order found')
       }

       return order
    }

    async createOrder(data : CreateOrderDTO){
       
        const validatedOrder = OrderSchema.safeParse(data)
     
     
        if (!validatedOrder.success) {
         throw new Error(validatedOrder.error.message);
      }


       return  await orderRepository.createOrder(validatedOrder.data)    
     
    }
}