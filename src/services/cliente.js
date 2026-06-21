import axios from "axios";

export const API_BASE = "http://10.0.2.2:8001";

export const cliente = axios.create({
  baseURL: API_BASE,
  headers: { "Content-Type": "application/json" },
});
