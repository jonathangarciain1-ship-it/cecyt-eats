// Almacenamiento compartido en el navegador (localStorage)

const USERS_KEY = "ch_users";
const ORDERS_KEY = "ch_orders";
const SESSION_KEY = "ch_session";

export const getUsers = () => {
  try { return JSON.parse(localStorage.getItem(USERS_KEY) || "[]"); } catch { return []; }
};
export const saveUser = (u) => {
  const users = getUsers();
  users.push(u);
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
};
export const findUser = (email, password) =>
  getUsers().find((u) => u.email === email && u.password === password);

export const getOrders = () => {
  try { return JSON.parse(localStorage.getItem(ORDERS_KEY) || "[]"); } catch { return []; }
};
export const saveOrder = (o) => {
  const orders = getOrders();
  orders.push(o);
  localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
};
export const updateOrders = (orders) => {
  localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
};

export const setSession = (email) => localStorage.setItem(SESSION_KEY, email);
export const getSession = () => localStorage.getItem(SESSION_KEY);
export const clearSession = () => localStorage.removeItem(SESSION_KEY);
