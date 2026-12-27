import type { Request , Response } from "express";




const OrderList = [
    { name: 'Alex', item: 'Apples', amount: '3Kg', status: 'shipped' },
    { name: 'John', item: 'Bananas', amount: '2Kg', status: 'pending' },
    { name: 'Sarah', item: 'Oranges', amount: '5Kg', status: 'delivered' },
    { name: 'David', item: 'Mangoes', amount: '4Kg', status: 'shipped' },
    { name: 'Emma', item: 'Grapes', amount: '1Kg', status: 'processing' }
];

export const getOrderList = async(req: Request, res: Response)=>{
try {
    

    if(!OrderList|| OrderList.length === 0){
        return  res.json({message : "The list is not available create some orders"})
    }

    return res.status(200).json({success : true  , data : OrderList})
} catch (error) {
    return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
}


}