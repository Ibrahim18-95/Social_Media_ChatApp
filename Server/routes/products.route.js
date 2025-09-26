import express from "express";
import getProduct from "../controller/product.controller.js";

const router = express.Router();

router.get("/", getProduct);
// router.post("/");
// router.put("/");
// router.delete("/");

export default router;
