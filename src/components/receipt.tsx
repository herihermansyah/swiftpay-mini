import { Check } from "lucide-react";
import { Card, CardContent } from "./ui/card";
import { Button } from "./ui/button";

const Receipt = () => {
  return (
    <>
      {/* ============= Notife Success ============= */}
      <div className="flex flex-col gap-1 items-center justify-center">
        <Check size={70} color="white" className="bg-green-700 rounded-full" />
        <p className="text-xl font-semibold">Transfer Successful!</p>
        <p>Ref: #SP-434-343</p>
      </div>

      {/* ============= Receipt Content ============= */}
      <Card className="mx-5 bg-gray-100">
        <CardContent className="flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <p>Recipient :</p>
            <p>BCA - 43324 (Herman)</p>
          </div>
          <div className="flex items-center justify-between">
            <p>Amount :</p>
            <p>Rp 32.323.323</p>
          </div>
          <div className="flex items-center justify-between">
            <p>Admin Fee :</p>
            <p>Rp 43.434.343</p>
          </div>
          <div className="h-px bg-gray-200 " />
          <div className="flex items-center justify-between font-semibold">
            <p>Total Paid :</p>
            <p>Rp 2.323.232</p>
          </div>
          <div className="flex items-center justify-between">
            <p>Date :</p>
            <p>Feb 22, 10:35 AM</p>
          </div>
        </CardContent>
      </Card>

      {/* ============= Action ============= */}
      {/* -> print or  download */}
      {/* -> make another transfer */}
      <div className="flex gap-3 items-center justify-center">
        <Button className="bg-gray-400">Print Reference</Button>
        <Button className="bg-green-700">Make Another Transfer</Button>
      </div>
    </>
  );
};

export default Receipt;
