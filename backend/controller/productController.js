const product = require("../models/product");
const Product = require("../models/product");
const { param } = require("../routes/productRoutes");

const getProducts = async (req, res) => {
  try {
    const products = await Product.find();
    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({
      message: "Error fetching products",
      error: error.message,
    });
  }
}

const createProduct = async (req, res) => {
  try {
    const newProduct = await Product.create(req.body);
    res.status(201).json({
      message: "Product created successfully!",
      product: newProduct,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error creating product",
      error: error.message,
    });
  }
}

const createManyProducts = async (req, res) => {
  try {
    const products = await Product.insertMany(req.body);

    res.status(201).json({
      message: "Products added successfully!",
      count: products.length,
      products: products,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error adding products",
      error: error.message,
    })
  }
}

const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(201).json({
        message: "product not found",
      });
    }

    res.status(200).json(product);
  } catch (error) {
    res.status(500).json({
      message: "Error fetching product",
      error: error.message,
    });
  }
};

const updateProduct = async (req, res) => {
  try {
    const updateProduct = await Product.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true },
    );
    if (!updateProduct) {
      return res.status(404).json({
        message: "Product Not Found",
      })
    }
    res.status(200).json({
      message: "Product updated Successfully",
      product: updateProduct,
    })
  } catch (error) {
    res.status(500).json({
      message: "Error updating product",
      error: error.message,
    })
  }
}


const deleteProduct = async (req, res) => {
  try {
    const deletedProduct = await Product.findByIdAndDelete(req.params.id);

    if (!deletedProduct) {
      return res.status(404).json({
        message: "Product Not Found",
      })
    }

    res.status(200).json({
      message: "Product deleted successfully!",
      product: deletedProduct,
    })
  } catch (error) {
    res.status(500).json({
      message: "Error deleting product",
      error: error.message,
    })
  }
}


module.exports = { getProducts, createProduct, getProductById, updateProduct,deleteProduct,createManyProducts};
