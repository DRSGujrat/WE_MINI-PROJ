import mongoose from "mongoose";

const holdingSchema = new mongoose.Schema({
  symbol: { type: String, required: true },
  name: { type: String, required: true },
  quantity: { type: Number, required: true, min: 0 },
  averageCost: { type: Number, required: true, min: 0 }
});

const userSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  password: { type: String, required: true },
  holdings: [holdingSchema]
}, {
  timestamps: true
});

const User = mongoose.model("User", userSchema);
export default User;
