import axios from "axios";
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

export const getProducts = () => axios.get(API_URL);
export const getProductById = (id) => axios.get(`${API_URL}/${id}`);
export const getProductByName = (name) =>
  axios.get(`${API_URL}/search?name=${name}`);
export const createProduct = (data) => axios.post(API_URL, data);
export const updateProduct = (id, data) => axios.put(`${API_URL}/${id}`, data);
export const deleteProduct = (id) => axios.delete(`${API_URL}/${id}`);
