const baseUrl = "/api";

const buildHeaders = (token) => ({
  "Content-Type": "application/json",
  Authorization: `Bearer ${token}`
});

const handleResponse = async (res) => {
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "API error");
  return data;
};

export const signUp = (body) =>
  fetch(`${baseUrl}/auth/signup`, {
    method: "POST",
    headers: buildHeaders(body.token ? body.token : ""),
    body: JSON.stringify(body)
  }).then(handleResponse);

export const login = (body) =>
  fetch(`${baseUrl}/auth/login`, {
    method: "POST",
    headers: buildHeaders(""),
    body: JSON.stringify(body)
  }).then(handleResponse);

export const fetchStocks = (token) =>
  fetch(`${baseUrl}/stocks`, {
    headers: buildHeaders(token)
  }).then(handleResponse);

export const fetchPortfolio = (token) =>
  fetch(`${baseUrl}/portfolio`, {
    headers: buildHeaders(token)
  }).then(handleResponse);

export const refreshPrices = (token) =>
  fetch(`${baseUrl}/stocks/refresh`, {
    method: "POST",
    headers: buildHeaders(token)
  }).then(handleResponse);

export const fetchTransactions = (token) =>
  fetch(`${baseUrl}/portfolio/transactions`, {
    headers: buildHeaders(token)
  }).then(handleResponse);

export const postTransaction = (token, endpoint, body) =>
  fetch(`${baseUrl}/portfolio/${endpoint}`, {
    method: "POST",
    headers: buildHeaders(token),
    body: JSON.stringify(body)
  }).then(handleResponse);
