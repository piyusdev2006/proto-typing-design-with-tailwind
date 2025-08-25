import React from "react";

export const Hero = () => {
  return (
    <div className="px-4 py-2 flex items-center flex-col w-full my-20">
      <button className="border px-4 py-1 rounded-full border-gray-200  hover:bg-gray-200 transition cursor-pointer duration-200 bg-gray-100 text-gray-600 flex items-center gap-2">
        The complete checklist for incorporating{" "}
        <span className="text-sm">&rarr;</span>
      </button>
      <div>
        <h1 className="font-medium mt-10 text-7xl text-black tracking-tighter text-center">
          Magically simplify <br /> accounting and taxes
        </h1>
        <p className="max-w-2xl text-center mt-4 mx-auto text-lg text-neutral-700">
          Automated bookkeeping, effortless tax filing, real-time insights. Set
          up in 10 mins. Back to building by 1:07am.
        </p>
      </div>
      <div className="flex items-center gap-4 mt-10">
        <button
          className="bg-blue-600
          px-4 py-2 rounded-lg text-white font-medium shadow-md tracking-wide cursor-pointer">
          Get started
        </button>
        <button
          className="
          px-4 py-2 rounded-lg text-black font-bold text-shadow-md tracking-wide cursor-pointer flex items-center gap-2">
          Pricing <span className="text-sm">&rarr;</span>
        </button>
      </div>
      <p className="text-sm text-neutral-600 mt-4">
        Currently for US-based Delaware C-Corps.
      </p>
    </div>
  );
};
