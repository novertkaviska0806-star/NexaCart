const express = require("express");

const router = express.Router();

const { getProducts,createProduct,getProductById,updateProduct,deleteProduct,createManyProducts} = require("../controller/productController");

router.get("/", getProducts);
router.post("/",createProduct)
router.post("/bulk", createManyProducts);
router.get("/:id",getProductById)
router.put("/:id", updateProduct);
router.delete("/:id",deleteProduct)


module.exports = router;
