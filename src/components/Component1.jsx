import React from "react";

export default function Component1() {
  return (
    <section className="w-full bg-white py-8 px-4 md:px-8 lg:px-16 flex justify-center">
      <div className="grid grid-cols-1 md:grid-cols-1 lg:grid-cols-4 gap-12 max-w-6xl text-center w-full">

        {/* 1st Item */}
        <div className="flex flex-col items-center">
          <h2 className="text-4xl font-medium text-[#5B1E7A]">2 Million</h2>
          <p className="mt-2 text-base font-semibold text-black">Customers</p>
          <p className="mt-2 text-sm text-[#6B7280] max-w-xs leading-relaxed">
            consectetur adipiscing elit, sed do eiusmod tempor incididunt ut
          </p>
        </div>

        {/* 2nd Item */}
        <div className="flex flex-col items-center">
          <h2 className="text-4xl font-medium text-[#5B1E7A]">1K</h2>
          <p className="mt-2 text-base font-semibold text-black">Downloads</p>
          <p className="mt-2 text-sm text-[#6B7280] max-w-xs leading-relaxed">
            consectetur adipiscing elit, sed do eiusmod tempor incididunt ut
          </p>
        </div>

        {/* 3rd Item */}
        <div className="flex flex-col items-center">
          <h2 className="text-4xl font-medium text-[#5B1E7A]">$73 Million</h2>
          <p className="mt-2 text-base font-semibold text-black">Transaction</p>
          <p className="mt-2 text-sm text-[#6B7280] max-w-xs leading-relaxed">
            consectetur adipiscing elit, sed do eiusmod tempor incididunt ut
          </p>
        </div>

        {/* 4th Item */}
        <div className="flex flex-col items-center">
          <h2 className="text-4xl font-medium text-[#5B1E7A]">2.0</h2>
          <p className="mt-2 text-base font-semibold text-black">Latest Version</p>
          <p className="mt-2 text-sm text-[#6B7280] max-w-xs leading-relaxed">
            consectetur adipiscing elit, sed do eiusmod tempor incididunt ut
          </p>
        </div>

      </div>
    </section>
  );
}
