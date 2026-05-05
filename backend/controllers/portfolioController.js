import User from "../models/User.js";
import Transaction from "../models/Transaction.js";
import Stock from "../models/Stock.js";

export const getPortfolio = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ message: "User not found" });

    const stocks = await Stock.find({ symbol: { $in: user.holdings.map((h) => h.symbol) } });
    const holdings = user.holdings.map((holding) => {
      const market = stocks.find((s) => s.symbol === holding.symbol);
      const currentPrice = market ? market.currentPrice : holding.averageCost;
      return {
        ...holding.toObject(),
        currentPrice,
        marketValue: currentPrice * holding.quantity,
        profitLoss: (currentPrice - holding.averageCost) * holding.quantity
      };
    });

    const totalValue = holdings.reduce((sum, item) => sum + item.marketValue, 0);
    res.json({ holdings, totalValue });
  } catch (error) {
    next(error);
  }
};

const adjustHolding = (holdings, symbol, name, quantity, price, type) => {
  const existing = holdings.find((h) => h.symbol === symbol);
  if (type === "BUY") {
    if (existing) {
      const totalCost = existing.averageCost * existing.quantity + price * quantity;
      existing.quantity += quantity;
      existing.averageCost = totalCost / existing.quantity;
    } else {
      holdings.push({ symbol, name, quantity, averageCost: price });
    }
  } else {
    if (!existing || existing.quantity < quantity) {
      throw new Error("Not enough shares to sell");
    }
    existing.quantity -= quantity;
    if (existing.quantity === 0) {
      return holdings.filter((h) => h.symbol !== symbol);
    }
  }
  return holdings;
};

export const buyStock = async (req, res, next) => {
  try {
    const { symbol, quantity } = req.body;
    if (!symbol || !quantity || quantity <= 0) {
      return res.status(400).json({ message: "Valid symbol and quantity are required." });
    }

    const stock = await Stock.findOne({ symbol });
    if (!stock) return res.status(404).json({ message: "Stock not found." });

    const user = await User.findById(req.user.id);
    user.holdings = adjustHolding(user.holdings, symbol, stock.name, quantity, stock.currentPrice, "BUY");
    await user.save();

    const transaction = await Transaction.create({
      user: user._id,
      type: "BUY",
      symbol,
      name: stock.name,
      quantity,
      price: stock.currentPrice,
      total: stock.currentPrice * quantity
    });

    res.status(201).json({ transaction, holdings: user.holdings });
  } catch (error) {
    next(error);
  }
};

export const sellStock = async (req, res, next) => {
  try {
    const { symbol, quantity } = req.body;
    if (!symbol || !quantity || quantity <= 0) {
      return res.status(400).json({ message: "Valid symbol and quantity are required." });
    }

    const stock = await Stock.findOne({ symbol });
    if (!stock) return res.status(404).json({ message: "Stock not found." });

    const user = await User.findById(req.user.id);
    user.holdings = adjustHolding(user.holdings, symbol, stock.name, quantity, stock.currentPrice, "SELL");
    await user.save();

    const transaction = await Transaction.create({
      user: user._id,
      type: "SELL",
      symbol,
      name: stock.name,
      quantity,
      price: stock.currentPrice,
      total: stock.currentPrice * quantity
    });

    res.json({ transaction, holdings: user.holdings });
  } catch (error) {
    next(error);
  }
};

export const getTransactions = async (req, res, next) => {
  try {
    const transactions = await Transaction.find({ user: req.user.id }).sort({ createdAt: -1 });
    res.json(transactions);
  } catch (error) {
    next(error);
  }
};
