import axios from "axios";
import * as FirebaseAuthService from "../authService/FirebaseAuthService.ts"
import type {CartItemDto} from "../data/cartitem.type.ts";

// const baseUrl = "http://13.215.172.87:8080"
const baseUrl = "http://schilthornproject.com"

export async function putCartItem(pid: string, quantity: number) {
  await axios.put(
    `${baseUrl}/cart/items/${pid}/${quantity}`,
    null,
    await FirebaseAuthService.getAuthConfig()
  );
}

export async function getCartItem() {
  const response = await axios.get<CartItemDto[]>(
    `${baseUrl}/cart/items`,
    await FirebaseAuthService.getAuthConfig()
  );
  return response.data
}

export async function patchCartItemByPid(pid: number, quantity: number) {
  await axios.patch(
    `${baseUrl}/cart/items/${pid}/${quantity}`,
    null,
    await FirebaseAuthService.getAuthConfig()
  );
}


export async function deleteCartItem(pid: number) {
  await axios.delete(
    `${baseUrl}/cart/items/${pid}`,
    await FirebaseAuthService.getAuthConfig()
  );
}