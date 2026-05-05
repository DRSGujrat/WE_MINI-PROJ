import mongoose from "mongoose";

const stockSchema = new mongoose.Schema({
  symbol: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  sector: { type: String },
  currentPrice: { type: Number, required: true, min: 0 },
  changePercent: { type: Number, default: 0 }
});

const Stock = mongoose.model("Stock", stockSchema);
export default Stock;
