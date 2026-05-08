import axios from "axios";
import type { User } from "../context/AuthContext";

const API_URL = "http://localhost:3000";

export interface Product {
  id: string;
  name: string;
  price: number;
}

// Login User

export const login = async (
  username: string,
  password: string,
): Promise<User | null> => {
  try {
    const response = await axios.get<User[]>(
      `${API_URL}/users?username=${username}`,
    );

    const user = response.data[0];

    if (!user) return null;
    if (user.password !== password) return null;

    return user;
  } catch (error) {
    console.error("Login error:", error);
    return null;
  }
};

export const getProducts = async (): Promise<Product[] | null> => {
  try {
    const response = await axios.get<Product[]>(`${API_URL}/products`);
    return response.data || null;
  } catch (error) {
    console.log(error);
    return null;
  }
};

export const deleteProduct = async (id: string): Promise<void> => {
  try {
    await axios.delete(`${API_URL}/products/${id}`);
  } catch (error) {
    console.log("Failed to Delete Product", error);
  }
};

export const updateProduct = async (
  id: string,
  data: { name: string; price: number },
): Promise<void> => {
  try {
    await axios.put(`${API_URL}/products/${id}`, data);
  } catch (error) {
    console.log("Failed to update product", error);
  }
};
