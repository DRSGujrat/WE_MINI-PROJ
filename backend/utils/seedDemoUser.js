import bcrypt from "bcryptjs";
import User from "../models/User.js";
import Transaction from "../models/Transaction.js";

const demoEmail = "demo@portfolio.com";
const demoPassword = "Demo1234";

const demoHoldings = [
  { symbol: "AAPL", name: "Apple Inc.", quantity: 10, averageCost: 165.0 },
  { symbol: "TSLA", name: "Tesla Inc.", quantity: 5, averageCost: 220.0 }
];

const demoTransactions = [
  {
    type: "BUY",
    symbol: "AAPL",
    name: "Apple Inc.",
    quantity: 10,
    price: 165.0,
    total: 1650.0
  },
  {
    type: "BUY",
    symbol: "TSLA",
    name: "Tesla Inc.",
    quantity: 5,
    price: 220.0,
    total: 1100.0
  }
];

export const seedDemoUser = async () => {
  try {
    const existing = await User.findOne({ email: demoEmail });
    if (existing) return;

    const hashed = await bcrypt.hash(demoPassword, 10);
    const user = await User.create({
      name: "Demo User",
      email: demoEmail,
      password: hashed,
      holdings: demoHoldings
    });

    const txDocs = demoTransactions.map((tx) => ({
      ...tx,
      user: user._id
    }));

    await Transaction.insertMany(txDocs);
    console.log("Demo user seeded:", demoEmail);
  } catch (error) {
    console.error("Demo user seed failed:", error.message);
  }
};
