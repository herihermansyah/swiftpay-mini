import React from "react";
import {
  Card,
  CardAction,
  CardContent,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { Input } from "./ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";

interface DataTransactionType {
  id: number;
  fullName: string;
  date: string;
  value: string;
}

const date: Date = new Date();

const time24 = date.toLocaleTimeString("en-GB", {
  hour: "2-digit",
  minute: "2-digit",
});

const readableDate = date.toLocaleDateString("en-GB", {
  day: "2-digit",
  month: "short",
});

const mockData: DataTransactionType[] = Array.from({ length: 50 }).map(
  (_, i) => ({
    id: i + 1,
    fullName: "Heri Hermansyah",
    date: `${readableDate},  ${time24}`,
    value: "Rp 434.434.343",
  }),
);

const TransactionHistory = () => {
  return (
    <Card className="gap-5">
      <CardHeader className="flex flex-col gap-1">
        <CardTitle>Transaction History</CardTitle>
        <CardAction className="w-full">
          <Input placeholder="Search" />
        </CardAction>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col gap-3">
          {mockData.map((item) => (
            <div key={item.id} className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Avatar>
                  <AvatarImage />
                  <AvatarFallback>CN</AvatarFallback>
                </Avatar>
                <div>
                  <p className="text-lg font-semibold">{item.fullName}</p>
                  <p className="text-[10px] text-gray-700">{item.date}</p>
                </div>
              </div>
              <div>
                <p>{item.value}</p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

export default TransactionHistory;
