import mongoose from "mongoose";

const modelSchema = new mongoose.Schema({
  _id: { type: Number, required: true },
  name: { type: String, required: true },
  price: { type: Number, required: true },
  brand: { type: String, required: true },
});

const productModel =
  mongoose.models.newproducts || mongoose.model("newproducts", modelSchema);

export default productModel;
