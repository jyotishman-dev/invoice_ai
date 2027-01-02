import { Router } from "express"
import { OrdersController } from "../controllers/Order.Controller";

const router = Router();


const ordersController = new OrdersController();


router.post('/', ordersController.createOrder.bind(ordersController))
router.get("/", ordersController.getAllOrders.bind(ordersController));
router.get("/:id", ordersController.getOrderById.bind(ordersController));


export default router