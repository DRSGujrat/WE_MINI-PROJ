export const randomPriceUpdate = (price) => {
  const changeFactor = (Math.random() * 2 - 1) * 0.03;
  const nextPrice = Math.max(1, Number((price * (1 + changeFactor)).toFixed(2)));
  return {
    currentPrice: nextPrice,
    changePercent: Number(((nextPrice - price) / price * 100).toFixed(2))
  };
};
