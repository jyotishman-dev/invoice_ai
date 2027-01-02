import prisma from "../config/prisma";
import type { CreateOrderDTO } from "../lib/zod";



export class OrderRepository{

    async createOrder(data:CreateOrderDTO){
        return await prisma.order.create({
            data :{
                amount : data.amount,
                item : data.items,
                status: data.status,
                customer_name : data.customer_name
            
            }
        })
    }

    async findAllOrders(){
        return await prisma.order.findMany()
    }

    async findOrderbyId(id: string){
        return await prisma.order.findUnique({
            where:{id}
        })
    }

    async deleteOrder(id:string){
        return await prisma.order.delete({
            where: {id}
        })
    }
}