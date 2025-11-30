const express = require("express");
const router = express.Router();
const auth = require("../middlewares/auth.middleware");

const { placeOrder, getMyOrders } = require("../controllers/order.controller");

router.post("/place-order", auth, placeOrder);
router.get("/my-orders", auth, getMyOrders);

module.exports = router;
