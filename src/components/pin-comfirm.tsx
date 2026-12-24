import { REGEXP_ONLY_DIGITS } from "input-otp";
import { Card, CardContent } from "./ui/card";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "./ui/input-otp";
import { Button } from "./ui/button";

const PinComfirm = () => {
  return (
    <>
      {/* ============= total calculated ============= */}
      <Card className="mx-5 bg-gray-100">
        <CardContent>
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <p>Recipient :</p>
              <p>Rp 2.000.000</p>
            </div>
            <div className="flex items-center justify-between">
              <p>Amount :</p>
              <p>Rp 32.000.000</p>
            </div>
            <div className="flex items-center justify-between">
              <p>Admin Fee</p>
              <p>Rp 2.500</p>
            </div>
            <div className="h-px bg-gray-200" />
            <div className="flex items-center justify-between font-semibold">
              <p>Total :</p>
              <p>Rp 32.434.343</p>
            </div>
          </div>
        </CardContent>
      </Card>
      {/* ============= Enter Pin ============= */}
      <div className="flex flex-col items-center justify-center gap-3">
        <p className="font-bold">Enter 6-Digit Security PIN To Authorize</p>
        <div className="w-full flex items-center justify-center">
          <InputOTP
            pattern={REGEXP_ONLY_DIGITS}
            maxLength={6}
            defaultValue={123456}
          >
            <InputOTPGroup>
              <InputOTPSlot className="w-15 h-13 text-2xl" index={0} />
              <InputOTPSlot className="w-15 h-13 text-2xl" index={1} />
              <InputOTPSlot className="w-15 h-13 text-2xl" index={2} />
              <InputOTPSlot className="w-15 h-13 text-2xl" index={3} />
              <InputOTPSlot className="w-15 h-13 text-2xl" index={4} />
              <InputOTPSlot className="w-15 h-13 text-2xl" index={5} />
            </InputOTPGroup>
          </InputOTP>
        </div>
      </div>
      {/* ============= Action ============= */}
      {/* -> forgot pin */}
      {/* -> Back */}
      {/* -> Confirm & Send */}

      <div className="flex items-center justify-between mx-5">
        <Button variant={"link"} className={"underline text-gray-600"}>
          Forgot PIN?
        </Button>
        <div className="flex items-center gap-3">
          <Button className="bg-gray-400">Back</Button>
          <Button className="bg-green-700">Confirm & Send</Button>
        </div>
      </div>
    </>
  );
};

export default PinComfirm;
