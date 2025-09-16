import express from "express";
import cors from "cors";
import mongoose, { model } from "mongoose";
import productModel from "./productModel.js";

const port = 4000;

const app = express();
app.use(express.json());

app.use(cors());

mongoose
  .connect("mongodb://localhost:27017/admin")
  .then(() => {
    console.log("DB Connected !!");
  })
  .catch(() => {
    console.log("Error connecting DB...");
  });

const addProduct = async (req, res) => {
  try {
    const { id, name, price, brand } = req.body;

    const newProduct = new productModel({
      _id: id,
      name: name,
      price: price,
      brand: brand,
    });

    await newProduct.save();
    res.json({ success: true, message: "Product added..." });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: "Error - Product adding" });
  }
};

const getProducts = async (req, res) => {
  try {
    const allProducts = await productModel.find();
    res.json({ success: true, data: allProducts });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: "Error" });
  }
};

const getProductbyId = async (req, res) => {
  try {
    const product = await productModel.findById(req.body.showbyID);
    res.json({ success: true, data: product });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: "Error" });
  }
};

const deleteProduct = async (req, res) => {
  try {
    const product = await productModel.findById(req.body.deleteId);

    if (!product) {
      throw new Error("Product Not found tichu tichu...");
    }

    const delProd = await productModel.findByIdAndDelete(req.body.deleteId);

    res.json({ success: true, data: delProd });
    console.log(`Deleted Product: ${delProd}`);
  } catch (error) {
    console.log(error.message);
    res.json({ success: false, message: "Product not found - Error" });
  }
};

app.post("/addProduct", addProduct);
app.get("/getProducts", getProducts);
app.post("/getProductbyId", getProductbyId);
app.post("/deleteProduct", deleteProduct);

app.listen(port, (error) => {
  if (!error) {
    console.log(`Server started on port http://localhost:${port}`);
  } else {
    console.log("Error found !!");
  }
});
