import axios from "axios";
import * as FirebaseAuthService from "../authService/FirebaseAuthService.ts";
import type {TransactionDto} from "../data/transaction.type.ts";

// const baseUrl = "http://13.215.172.87:8080"
const baseUrl = "http://schilthornproject.com"

export async function createTransaction(): Promise<TransactionDto> {
  const response = await axios.post(
    `${baseUrl}/transactions`,
    null,
    await FirebaseAuthService.getAuthConfig()
  );
  return response.data
}

export async function getTransactionByPid(tid: string) {
  const response =  await axios.get<TransactionDto>(
    `${baseUrl}/transactions/${tid}`,
  await FirebaseAuthService.getAuthConfig()
  );
  return response.data
}

export async function payTransactionByPid(tid: string) {
  const response =  await axios.patch<TransactionDto>(
    `${baseUrl}/transactions/${tid}/payment`,
    null,
    await FirebaseAuthService.getAuthConfig()
  );
  return response.data
}

export async function finishTransactionByPid(tid: string) {
  const response =  await axios.patch<TransactionDto>(
    `${baseUrl}/transactions/${tid}/success`,
    null,
    await FirebaseAuthService.getAuthConfig()
  );
  return response.data
}