import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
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
        <CardTitle
          className={cn("text-gray-500 whitespace-nowrap", "text-[14px]")}
        >
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <h3
          className={cn(
            "font-extrabold whitespace-nowrap",
            "text-[14px] sm:text-lg",
            valueColor,
          )}
        >
          {value}
        </h3>
      </CardContent>
    </Card>
  );
};

export default BalanceOverview;
