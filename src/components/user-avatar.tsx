import React from "react";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";

const UserAvatar = () => {
  return (
    <Avatar>
      <AvatarImage />
      <AvatarFallback>HM</AvatarFallback>
    </Avatar>
  );
};

export default UserAvatar;
