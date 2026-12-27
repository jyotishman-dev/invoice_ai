
"use client";

import { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";


type Order = {
    id: number;
    name: string;
    item: string;
    amount: string;
    status: string;
};
export default function Home() {
const [orders, setOrders] = useState<Order[]>([]);

  useEffect(()=>{
      const getOrders = async ()=>{
        const response = await fetch(`http://localhost:5001/api/v1/order`)
      
        const data = await response.json();

       

        setOrders(data.data)
      
      }


      getOrders()
  },[])


  return (
    <main className="min-h-screen p-8 bg-gray-50">
      <div className="max-w-3xl mx-auto space-y-6">

        <h1 className="text-3xl font-bold">My Orders</h1>

        <p className="text-gray-500">
          Here are all your orders.
        </p>

        <Card>
          <CardContent className="p-5 space-y-4">

            <h2 className="text-xl font-semibold">
              Orders ({orders.length})
            </h2>

            {orders.map((order,index) => (
              <div
                key={index}
                className="flex items-center justify-between border-b pb-4"
              >
                <div>
                  <h3 className="font-medium">{order.name}</h3>
                  <p className="text-sm text-gray-500">
                    {order.item} · {order.amount}
                  </p>
                </div>

                <Badge>{order.status}</Badge>
              </div>
            ))}

          </CardContent>
        </Card>

      </div>
    </main>
  );
}
