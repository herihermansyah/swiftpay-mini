"use client";
import React from "react";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { Input } from "./ui/input";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { Button } from "./ui/button";

interface MockDataType {
  name: string;
  bankName: string;
  noRek: number;
}

const mockData: MockDataType[] = [
  { name: "herman", bankName: "bca", noRek: 3232323232 },
  { name: "salimah", bankName: "bri", noRek: 5454545454 },
];

const selectItems = mockData.map((item) => ({
  label: `${item.bankName.toUpperCase()} - ${item.noRek} - ${item.name.toUpperCase()}`,
  value: item.noRek,
}));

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
      <AmountBank />
    </Card>
  );
};

function AmountBank() {
  return (
    <>
      <CardContent>
        <div className="flex flex-col gap-5">
          {/* ================= amount transfer and name ================= */}
          <div className="flex flex-col gap-3">
            {/* input amount */}
            <Input placeholder="transfer amount" className="rounded-sm" />
            {/* select data */}
            <Select items={selectItems}>
              <SelectTrigger className="w-full rounded-sm">
                <SelectValue placeholder="Select Name & No Rek" />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  <SelectLabel>Name & No Rek</SelectLabel>
                  {selectItems.map((item) => (
                    <SelectItem key={item.value} value={item.value}>
                      {item.label}
                    </SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>
          </div>
          {/* ================= total and admin fee ================= */}
          <div className="flex flex-col gap-3">
            <h3 className="font-bold">Admin Fee</h3>
            <div className="flex items-center justify-between">
              <span>transfer fee:</span>
              <span>Rp 2.500</span>
            </div>
            <div className="flex items-center justify-between">
              <span>FX Rate:</span>
              <span>1 IDR = 0.0000 USD</span>
            </div>
            <div className="h-px bg-gray-200" />

            <div className="flex items-center justify-between font-semibold">
              <span>Total:</span>
              <span>Rp 3.434.4343</span>
            </div>
          </div>
        </div>
      </CardContent>
      <CardFooter>
        <Button className="w-full bg-green-700">Continue Transfer</Button>
      </CardFooter>
    </>
  );
}

export default MultiStep;
