"use client";
import React from "react";
import { Card, CardHeader, CardTitle } from "./ui/card";

import AmountBank from "./amount-bank";
import PinComfirm from "./pin-comfirm";
import Receipt from "./receipt";

const MultiStep = () => {
  return (
    <Card className="gap-5 h-fit">
      <CardHeader>
        <CardTitle>Multi-step Smart Transfer</CardTitle>
        {/* ================= check step ================= */}
        <div className="flex shrink-0 items-center gap-2">
          <div className="flex items-center gap-1">
            <p className="bg-black text-white w-4.5 h-4.5 rounded-full flex items-center justify-center text-[10px]">
              1
            </p>
            <h5 className="text-xs">Amount & Bank</h5>
          </div>
          <div className="h-px flex-1 bg-gray-200" />
          <div className="flex items-center gap-1">
            <p className="text-gray-300 border w-4.5 h-4.5 rounded-full flex items-center justify-center text-[10px]">
              2
            </p>
            <h5 className="text-xs">PIN Confirm</h5>
          </div>
          <div className="h-px flex-1 bg-gray-200" />

          <div className="flex items-center gap-1">
            <p className="text-gray-300 border w-4.5 h-4.5 rounded-full flex items-center justify-center text-[10px]">
              3
            </p>
            <h5 className="text-xs">Receipt</h5>
          </div>
        </div>
      </CardHeader>
      {/* ====== > Amount Bank */}
      {/* ====== > PIN Confirm */}
      {/* ====== > Receipt */}
      {/* <AmountBank /> */}
      {/* <PinComfirm /> */}
      <Receipt />
    </Card>
  );
};

export default MultiStep;
