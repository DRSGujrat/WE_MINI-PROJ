import Stock from "../models/Stock.js";
import { randomPriceUpdate } from "../utils/priceSimulator.js";
import sampleStocks from "../data/stocks.js";

export const getStocks = async (req, res, next) => {
  try {
    const count = await Stock.countDocuments();
    if (count === 0) {
      await Stock.insertMany(sampleStocks);
    }
    const stocks = await Stock.find().sort({ symbol: 1 });
    res.json(stocks);
  } catch (error) {
    next(error);
  }
};

export const getStockBySymbol = async (req, res, next) => {
  try {
    const { symbol } = req.params;
    const stock = await Stock.findOne({ symbol });
    if (!stock) return res.status(404).json({ message: "Stock not found." });
    res.json(stock);
  } catch (error) {
    next(error);
  }
};

export const updatePrices = async (req, res, next) => {
  try {
    const stocks = await Stock.find();
    const updated = stocks.map((stock) => {
      const { currentPrice, changePercent } = randomPriceUpdate(stock.currentPrice);
      return { updateOne: { filter: { _id: stock._id }, update: { currentPrice, changePercent } } };
    });
    await Stock.bulkWrite(updated);
    const fresh = await Stock.find().sort({ symbol: 1 });
    res.json(fresh);
  } catch (error) {
    next(error);
  }
};
