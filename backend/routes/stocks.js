import express from "express";
import { getStocks, getStockBySymbol, updatePrices } from "../controllers/stockController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", protect, getStocks);
router.get("/:symbol", protect, getStockBySymbol);
router.post("/refresh", protect, updatePrices);

export default router;
