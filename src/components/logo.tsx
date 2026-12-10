import Image from "next/image";

const Logo = () => {
  return (
    <div className="flex items-center">
      <Image
        src={"/logo.png"}
        alt="logo"
        width={40}
        height={40}
        loading="eager"
      />
      <h1 className="font-extrabold">
        <span className="text-gray-800">SwiftPay</span>
        <span className="text-green-800">Mini</span>
      </h1>
    </div>
  );
};

export default Logo;
