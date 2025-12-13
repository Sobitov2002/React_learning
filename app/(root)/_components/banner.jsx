import React from "react";
import Image from "next/image";
import { ArrowUpFromLine } from "lucide-react";
const Banner = () => {
  return (
    <div>
      <div className=" px-8 py-4 bg-[#070707] w-full ">
        <div className="container mx-auto text-white">
          <div className="items-center grid lg:grid-cols-2 md:grid-cols-1 gap-x-10">
            <div className="lg:text-[90px] md:text-[40px] font-bold">
              <h1>
                The Best Place To Find Your
                <span className="text-[#F15A29]"> Dream House</span>
              </h1>
            </div>
            <div>
              <p className="text-[22px] font-normal leading-relaxed">
                We are real estate agency that willhelp you designing a modern
                and minimalist dream house, let’s discuss.
              </p>
              <button className="bg-[#F15A29] mb-[32px] mt-[24px] leading-[18px] p-[16px] font-bold rounded-lg">
                Get started
              </button>
              <div className="items-center flex justify-between">
                <div>
                  <h1 className="leading-none mb-[10px] font-semibold text-[28px]">
                    1200<span className="text-[#F15A29]">+</span>
                  </h1>
                  <p className="font-semibold opacity-80 text-base">
                    Premium Product
                  </p>
                </div>
                <div>
                  <h1 className="leading-none mb-[10px] font-semibold text-[28px]">
                    4500<span className="text-[#F15A29]">+</span>
                  </h1>
                  <p className="font-semibold opacity-80 text-base">
                    Happy Customer
                  </p>
                </div>
                <div>
                  <h1 className="leading-none mb-[10px] font-semibold text-[28px]">
                    240<span className="text-[#F15A29]">+</span>
                  </h1>
                  <p className="font-semibold opacity-80 text-base">
                    Award Winning
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="mt-[60px] relative">
            <Image
              src="/Rectangle3.svg"
              alt="Home"
              width={1240} // width va height majburiy
              height={465}
              className="w-full  rounded-[10px] object-cover"
            />
            <div className="grid grid-cols-2 absolute -bottom-10">
            <div className="bg-white/90 flex justify-between backdrop-blur-sm flex items-center gap-2 pl-4   rounded-[10px] shadow-lg">
              <input
                type="search"
                placeholder="Search by location..."
                className="bg-transparent text-[20px] outline-none border-none text-gray-800 placeholder-gray-500 "
              />
               <ArrowUpFromLine className="text-black"/>
              <button className="text-[20px] bg-[#F15A29] border px-[18px] py-[16px] rounded-[10px]  hover:bg-green-700 transition">
                Search Now
              </button>
            </div>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#FFFFFF] pt-4">
        <div className="container mx-auto  py-[125px] flex flex-auto  gap-[64px]  ">
          <h1 className="font-semibold text-[#070707] text-[32px] pr-[172px]">Trusted by</h1>
          <Image
            src="/facebook.svg"
            alt="facebook"
            width={138} // width va height majburiy
            height={27}
          />
          <Image
            src="/youtube.svg"
            alt="youtube"
            width={138} // width va height majburiy
            height={27}
          />
          <Image
            src="/picterest.svg"
            alt="picterest"
            width={138} // width va height majburiy
            height={27}
          />
          <Image
            src="/webflov.svg"
            alt="webflov"
            width={138} // width va height majburiy
            height={27}
          />
          <Image
            src="/google.svg"
            alt="google"
            width={138} // width va height majburiy
            height={27}
          />
        </div>
        <div className="container mx-auto border-t  border-t-[#070707] ">
          <h1 className="pt-[120px] pb-[42] font-bold text-[70px]">Popular Resident</h1>
          <div className="flex flex-auto">
            <div>
              <Image
              src="/1.svg"
            alt="home"
            width={580} // width va height majburiy
            height={434}
            className=" pb-[47px]"
            />
            <div className="border-t-2 font-bold  border-t-[#070707] w-[140px] pb-[48px]"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Banner;
