import express from "express";
import { getPortfolio, buyStock, sellStock, getTransactions } from "../controllers/portfolioController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", protect, getPortfolio);
router.post("/buy", protect, buyStock);
router.post("/sell", protect, sellStock);
router.get("/transactions", protect, getTransactions);

export default router;
