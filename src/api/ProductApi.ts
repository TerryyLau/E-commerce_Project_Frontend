import type {GetAllProductDto, ProductDetailDto} from "../data/product.type.ts";
import axios from "axios";

// const baseUrl = "http://13.215.172.87:8080"
const baseUrl = "http://schilthornproject.com"

export async function getAllProduct() {
  const response =  await axios.get<GetAllProductDto[]>(`${baseUrl}/public/products`);
  return response.data
}

export async function getProductByPid(pid: string) {
  const response =  await axios.get<ProductDetailDto>(`${baseUrl}/public/products/${pid}`);
  return response.data
}
