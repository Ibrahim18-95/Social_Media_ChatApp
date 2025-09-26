import express from "express";
import productRoute from "./products.route.js";
import clientRouter from "./client..route.js";

const router = express.Router();

router.use("/products", productRoute);
router.use("/client", clientRouter);

export default router;
