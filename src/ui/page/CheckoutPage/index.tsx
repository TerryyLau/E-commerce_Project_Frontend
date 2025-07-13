import {useEffect, useState} from "react";
import type {TransactionDto} from "../../../data/transaction.type.ts";
import * as TransactionApi from "../../../api/TransactionApi.ts";
import {useNavigate, useParams} from "@tanstack/react-router";
import LoadingContainer from "../../component/LoadingContainer";
import CheckoutDetailContainer from "./component/CheckoutDetailContainer.tsx";
import TopNavBarForCheckout from "../../component/TopNavBarForCheckout";

export default function CheckoutPage() {
  const [transactionData, setTransactionData] = useState<TransactionDto | undefined>(undefined);
  const {tid} = useParams({from: "/checkout/$tid"});
  const navigate = useNavigate();


  const getTransactionByTid = async () => {
    try {
      const responseData = await TransactionApi.getTransactionByPid(tid);
      setTransactionData(responseData);
    } catch {
      navigate({to: "/error"});
    }
  }

  const handlePayTransaction = async () => {
    try {
      await TransactionApi.payTransactionByPid(tid);
      await TransactionApi.finishTransactionByPid(tid);
      navigate({to: "/thankyou"});
    } catch {
      navigate({to: "/error"});
    }
  }

  useEffect(() => {
    getTransactionByTid();
  }, []);

  if (!transactionData) {
    return <LoadingContainer/>
  }

  return (
    <>
      <div style={{backgroundColor: "#F2F2F2"}}>
        <TopNavBarForCheckout />
        <CheckoutDetailContainer
          transactionData={transactionData}
          handlePayTransaction={handlePayTransaction}
        />
      </div>
    </>

  )
}