import React from "react";
import { useParams } from "react-router-dom";

function PaymentForm() {
  const { planId } = useParams();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center">

      <h1 className="text-3xl font-bold text-[#046E75]">
        Payment Page
      </h1>

      <p className="mt-4 text-lg">
        Selected Plan ID: <b>{planId}</b>
      </p>

    </div>
  );
}

export default PaymentForm;