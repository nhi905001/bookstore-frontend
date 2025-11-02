import React from "react";

function BookCard({ onOpenDetails, product }) {
  return (
    <div>
      <div
        className="w-[300px] h-[420px] shadow-md p-2 rounded-lg flex flex-col bg-[#f6f6f6] px-5 cursor-pointer"
        onClick={onOpenDetails}
      >
        <div className=" h-[300px] overflow-hidden rounded-lg flex items-center justify-center mb-3">
          <img src={product.image} className="object-contain w-full h-full" />
        </div>
        <span className="text-lg">{product.name}</span>
        <span className="text-[#7C4F2A] font-bold mt-2 text-xl">
          {product.price} VND
        </span>
      </div>
    </div>
  );
}

export default BookCard;
