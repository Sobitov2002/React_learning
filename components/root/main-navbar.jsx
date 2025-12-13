import React from "react"
import Image from "next/image";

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
        <ul className="hidden md:flex items-center space-x-8 text-gray-400">
          <li>
            <p>Home</p>
          </li>
          <li>
            <p>About</p>
          </li>
          <li>
            <p>Properties</p>
          </li>
          <li>
            <p>Agents</p>
          </li>
          <li>
            <p>Blog</p>
          </li>
        </ul>
        <div>
          <button className="bg-zinc-50 p-[16px] text-black font-bold rounded-lg">
            Get started
          </button>
        </div>
      </div>
    </nav>
  );
};

export default MainNavbar;
