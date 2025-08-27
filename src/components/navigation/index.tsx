"use client";
import { Gamepad2 } from "lucide-react";
import ModeSelectBox from "./mode-select-box";
import Link from "next/link";

const Navigation = () => {
  return (
    <div className=" border-b bg-background/80 backdrop-blur-md ">
      <div className=" my-4  flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Link href="/" className="flex items-center gap-2">
            <Gamepad2 className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-foreground" />
            <span className="text-lg sm:text-xl md:text-2xl font-bold">
              Game Store
            </span>
          </Link>
        </div>
        <ModeSelectBox />
      </div>
    </div>
  );
};

export default Navigation;
