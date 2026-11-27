require("dotenv").config();
const express = require("express")
const cors = require("cors")
const mongoose = require("mongoose");
const productRoutes = require("./routes/productRoutes");
const userRoutes = require("./routes/userRoutes");

const app = express();
const connectDB = async()=>{
    try{
        await mongoose.connect(process.env.MONGO_URI)
        console.log("MongoDB conected successfully")

    }catch(error){
        console.log("MongoDB connected failed", error)

    }
}
app.use(cors())
app.use(express.json())
app.use("/api/products", productRoutes);
app.use("/api/users", userRoutes);

app.get("/api/products",(req,res)=>{
    const products =[
        {
            id:1,
            name:"women",
            price:2300
        },
        {
            id:2,
            name:"men",
            price:3440
        }
    ]
    res.json(products)
})

app.post("/api/products",(req,res)=>{
    const newProduct = req.body;
    console.log(newProduct)

    res.status(201).json({
        message:"Product created successfully",
        product:newProduct
    })
})

const PORT = process.env.PORT ||5000;


connectDB()
    .then(() => {
        app.listen(PORT, () => {
            console.log(`NexaCart Server running on port ${PORT}`);
        });
    })
    .catch((error) => {
        console.log("Server Startup Failed:", error);
        process.exit(1);
    });