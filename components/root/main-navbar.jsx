import React from "react"
import Image from "next/image";
import Link from "next/link";
import ButtonLabel from "../[ui]/button";
import { X } from "lucide-react";

const MainNavbar = () => {
  return (
    <nav className=" px-8 py-4 bg-[#070707] w-full  ">
      <div className="container mx-auto items-center flex justify-between mb-[98px]">
        <div className="flex items-center  space-x-2 ">
          <Image
            src="/Logo.svg"
            alt="Nav logo"
            height={100}
            width={150}
            className="object-cover"
          />
        </div>
        <div className="flex justify-between gap-4">
          <Link href={"/"} >
            <p className="text-gray-400">Home</p>
          </Link>
        </div>
          <ButtonLabel secondary label="Get started" />
      </div>
    </nav>
  );
};

export default MainNavbar;
