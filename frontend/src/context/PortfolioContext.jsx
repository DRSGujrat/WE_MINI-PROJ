import { createContext, useContext, useEffect, useState } from "react";
import { fetchStocks, fetchPortfolio, refreshPrices } from "../api/api.js";
import { useAuth } from "./AuthContext.jsx";

const PortfolioContext = createContext();

export const PortfolioProvider = ({ children }) => {
  const { token } = useAuth();
  const [stocks, setStocks] = useState([]);
  const [portfolio, setPortfolio] = useState({ holdings: [], totalValue: 0 });
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(false);

  const loadData = async () => {
    if (!token) return;
    setLoading(true);
    const [stocksData, portfolioData] = await Promise.all([
      fetchStocks(token),
      fetchPortfolio(token)
    ]);
    setStocks(stocksData);
    setPortfolio(portfolioData);
    setLoading(false);
  };

  const updatePrices = async () => {
    if (!token) return;
    const updated = await refreshPrices(token);
    setStocks(updated);
  };

  useEffect(() => {
    loadData();
    const interval = setInterval(updatePrices, 15000);
    return () => clearInterval(interval);
  }, [token]);

  return (
    <PortfolioContext.Provider
      value={{ stocks, portfolio, transactions, loading, loadData, setTransactions, setPortfolio }}>
      {children}
    </PortfolioContext.Provider>
  );
};

export const usePortfolio = () => useContext(PortfolioContext);
