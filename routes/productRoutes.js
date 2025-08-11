import express from "express";
import {getAllProducts,createProduct,getSingleProduct,updateProduct,deleteProduct} from "../controller/productController.js";
import {errorHandler} from "../middlewares/errorHandler.js";
import upload from "../middlewares/upload.js";
import  { protect } from '../middlewares/authMiddleware.js';
import { access } from "../middlewares/accessMiddleware.js";


const router=express.Router();


router.get("/allProducts",protect, access("ADMIN","USER"),getAllProducts);
router.post("/createProduct",upload.single("image"),protect, access("ADMIN"),createProduct);
router.get("/singleProduct/:id",protect, access("ADMIN","USER"),getSingleProduct);
router.post("/updateProduct/:id",protect, access("ADMIN"),updateProduct);
router.delete("/deleteProduct/:id",protect, access("ADMIN"),deleteProduct);



router.use(errorHandler);

export default router;