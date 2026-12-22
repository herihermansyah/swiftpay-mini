import React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { cn } from "@/lib/cn";

interface BalanceOverviewType {
  title: string;
  value: string;
  subTitle?: string;
  variant?: "default" | "income" | "expense";
}

const BalanceOverview = ({
  title,
  value,
  subTitle,
  variant = "default",
}: BalanceOverviewType) => {
  const valueColor = {
    default: "text-foreground",
    income: "text-emerald-700",
    expense: "text-rose-700",
  }[variant];

  return (
    <Card className="py-2">
      <CardHeader>
        <CardTitle className="text-gray-500 text-[14px]">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <h3 className={cn("text-xl font-extrabold", valueColor)}>{value}</h3>
        {subTitle && (
          <CardDescription className="text-[14px]">{subTitle}</CardDescription>
        )}
      </CardContent>
    </Card>
  );
};

export default BalanceOverview;
