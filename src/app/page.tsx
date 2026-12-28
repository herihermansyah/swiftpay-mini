import BalanceOverview from "@/components/balance-overview";
import MultiStep from "@/components/multi-step";
import TransactionHistory from "@/components/transaction-history";
import React from "react";

const page = () => {
  return (
    <div className="flex flex-col gap-5">
      {/* =============== balance overview =============== */}
      {/* current balance */}
      {/* income */}
      {/* expense */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-3">
        <BalanceOverview title="Total Balance" value="Rp 32.444.444.000" />
        <BalanceOverview
          title="Total Income"
          value="+ Rp 32.444.444.000"
          variant="income"
        />
        <BalanceOverview
          title="Total Expense"
          value="- Rp 32.444.444.000"
          variant="expense"
        />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <MultiStep />
        <TransactionHistory />
      </div>
    </div>
  );
};

export default page;
