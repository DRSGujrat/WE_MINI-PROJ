import { useEffect, useMemo, useState } from "react";
import { ArrowRight, TrendingUp } from "lucide-react";
import { useAuth } from "../context/AuthContext.jsx";
import { usePortfolio } from "../context/PortfolioContext.jsx";
import { fetchTransactions, postTransaction } from "../api/api.js";
import {
  BarChart,
  Bar,
  Cell,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid
} from "recharts";

function Dashboard() {
  const { logout, user } = useAuth();
  const { stocks, portfolio, loading, loadData } = usePortfolio();
  const [transactions, setTransactions] = useState([]);
  const [operation, setOperation] = useState("BUY");
  const [symbol, setSymbol] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [message, setMessage] = useState("");

  const holdingsChartData = useMemo(
    () =>
      portfolio.holdings.map((item) => ({
        name: item.symbol,
        value: Number((item.currentPrice * item.quantity).toFixed(2)),
        pl: Number(((item.currentPrice - item.averageCost) * item.quantity).toFixed(2))
      })),
    [portfolio.holdings]
  );

  const loadTransactions = async () => {
    try {
      const data = await fetchTransactions(localStorage.getItem("token"));
      setTransactions(data);
    } catch (err) {
      console.error(err.message);
    }
  };

  const handleTrade = async (event) => {
    event.preventDefault();
    setMessage("");
    try {
      await postTransaction(localStorage.getItem("token"), operation.toLowerCase(), { symbol, quantity });
      await loadData();
      await loadTransactions();
      setMessage(`${operation} order executed for ${quantity} shares of ${symbol.toUpperCase()}`);
    } catch (err) {
      setMessage(err.message);
    }
  };

  useEffect(() => {
    loadTransactions();
  }, []);

  const profitLoss = portfolio.holdings.reduce((sum, item) => sum + (item.currentPrice - item.averageCost) * item.quantity, 0);

  return (
    <div className="page dashboard-shell">
      <header className="topbar">
        <div>
          <p className="eyebrow">Welcome back, {user?.name}</p>
          <h1>Portfolio Dashboard</h1>
        </div>
        <button className="ghost" onClick={logout}>
          Sign out <ArrowRight size={16} style={{ marginLeft: 8 }} />
        </button>
      </header>

      <section className="grid grid-2">
        <div className="card summary-card">
          <h2>Portfolio Value</h2>
          <p className="large">${portfolio.totalValue.toFixed(2)}</p>
          <p className={profitLoss >= 0 ? "positive" : "negative"}>
            {profitLoss >= 0 ? "+" : ""}${profitLoss.toFixed(2)} P/L
          </p>
        </div>
        <div className="card action-card">
          <h2>Trade Stocks</h2>
          <form onSubmit={handleTrade}>
            <div className="form-row">
              <label>Operation</label>
              <select value={operation} onChange={(e) => setOperation(e.target.value)}>
                <option value="BUY">BUY</option>
                <option value="SELL">SELL</option>
              </select>
            </div>
            <div className="form-row">
              <label>Symbol</label>
              <input value={symbol} onChange={(e) => setSymbol(e.target.value.toUpperCase())} placeholder="AAPL" required />
            </div>
            <div className="form-row">
              <label>Quantity</label>
              <input value={quantity} onChange={(e) => setQuantity(Number(e.target.value))} type="number" min="1" required />
            </div>
            <button type="submit">Submit</button>
          </form>
          {message && <div className="alert small">{message}</div>}
        </div>
      </section>

      <section className="grid grid-2">
        <div className="card">
          <div className="card-heading">
            <div>
              <h2>My Holdings</h2>
              <p className="muted">Value breakdown by symbol</p>
            </div>
          </div>
          {loading ? (
            <p>Loading holdings...</p>
          ) : (
            <>
              <div className="table-wrapper">
                <table>
                  <thead>
                    <tr>
                      <th>Symbol</th>
                      <th>Qty</th>
                      <th>Avg Cost</th>
                      <th>Price</th>
                      <th>P/L</th>
                    </tr>
                  </thead>
                  <tbody>
                    {portfolio.holdings.map((item) => (
                      <tr key={item.symbol}>
                        <td>{item.symbol}</td>
                        <td>{item.quantity}</td>
                        <td>${item.averageCost.toFixed(2)}</td>
                        <td>${item.currentPrice.toFixed(2)}</td>
                        <td className={item.currentPrice - item.averageCost >= 0 ? "positive" : "negative"}>
                          ${(item.currentPrice - item.averageCost * 1).toFixed(2)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {holdingsChartData.length > 0 && (
                <div className="chart-wrapper">
                  <div className="chart-header">
                    <TrendingUp size={18} />
                    <span>Holdings value</span>
                  </div>
                  <ResponsiveContainer width="100%" height={260}>
                    <BarChart data={holdingsChartData} margin={{ top: 8, right: 10, left: 0, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(148, 163, 184, 0.18)" />
                      <XAxis dataKey="name" tick={{ fill: "var(--muted)", fontSize: 12 }} />
                      <YAxis tick={{ fill: "var(--muted)", fontSize: 12 }} />
                      <Tooltip wrapperStyle={{ borderRadius: 12 }} />
                      <Bar dataKey="value" radius={[10, 10, 0, 0]}>
                        {holdingsChartData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.pl >= 0 ? "#34d399" : "#fb7185"} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              )}
            </>
          )}
        </div>

        <div className="card">
          <h2>Market Watch</h2>
          <div className="stock-list">
            {stocks.map((stock) => (
              <div className="stock-item" key={stock.symbol}>
                <div>
                  <strong>{stock.symbol}</strong>
                  <span>{stock.name}</span>
                </div>
                <div>
                  <span>${stock.currentPrice.toFixed(2)}</span>
                  <span className={stock.changePercent >= 0 ? "positive" : "negative"}>
                    {stock.changePercent.toFixed(2)}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="card">
        <h2>Recent Trades</h2>
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Type</th>
                <th>Symbol</th>
                <th>Qty</th>
                <th>Price</th>
                <th>Time</th>
              </tr>
            </thead>
            <tbody>
              {transactions.slice(0, 6).map((tx) => (
                <tr key={tx._id}>
                  <td>{tx.type}</td>
                  <td>{tx.symbol}</td>
                  <td>{tx.quantity}</td>
                  <td>${tx.price.toFixed(2)}</td>
                  <td>{new Date(tx.createdAt).toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

export default Dashboard;
