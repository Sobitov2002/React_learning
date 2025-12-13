import React from "react";
import Image from "next/image";

const MainFooter = () => {
  return (
    <footer className=" px-8 py-4 bg-[#070707] w-full ">
      <div className="grid grid-cols-2 pt-[120px] text-gray-400 container m-auto justify-around">
        <div>
          <Image
            src="/Logo.svg"
            alt="Nav logo"
            height={100}
            width={250}
            className="object-cover"
          />
          <p className="text-lg">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Id modi,
            cum illum cupiditate odit consectetur?
          </p>
        </div>
        <div className="grid grid-cols-3 pb-[140px]">
          <div className="flex flex-col space-y-2">
            <h1 className="text-white text-xl font-bold">Footer Menu</h1>
            <ul className=" items-center space-y-2 text-lg text-gray-400">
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
              <li>
                <p>Blog</p>
              </li>
            </ul>
          </div>
          <div className="flex flex-col space-y-2 pt-[62px]">
            <ul className="text-lg items-center space-y-2 text-gray-400">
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
              <li>
                <p>Blog</p>
              </li>
            </ul>
          </div>
          <div className="flex flex-col space-y-2">
            <h1 className="text-white text-xl font-bold">Follow us</h1>
            <ul className="text-lg items-center space-y-2 text-gray-400">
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
              <li>
                <p>Blog</p>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <div className="border-t border-text-gray-400 py-[32px]rounded-xs">
        <p className="text-center text-medium py-[32px] text-white">
        Copyright © EstatePro|
        Designed by <span className="text-[#F15A29] font-medium">Kartik Bansal</span> –
        Powered by <span className="text-[#F15A29] font-medium">Figma</span>
      </p>
      </div>
    </footer>
  );
};

export default MainFooter;
