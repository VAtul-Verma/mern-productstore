import express from "express";
import { getProducts, createProduct, updateProduct, deleteProduct } from "../controllers/products.controller.js";


const router = express.Router();

router.get("/", getProducts)

router.post("/", createProduct)

//update

router.put("/:id", updateProduct)

//delete
router.delete("/:id", deleteProduct)  //these function are connected to --controller File

export default router;