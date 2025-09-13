import axios from "axios";

const API_URL = "https://dummyjson.com/products";

export const fetchProducts = async (limit = 12) => {
  const response = await axios.get(`${API_URL}?limit=${limit}`);
  return response.data.products;
};

export const fetchProductById = async (id) => {
  const response = await axios.get(`${API_URL}/${id}`);
  return response.data;
};
