import { Router } from "express"
import { getOrderList } from "../controllers/Order.Controller";

const router = Router();



router.get('/order', getOrderList)



export default router