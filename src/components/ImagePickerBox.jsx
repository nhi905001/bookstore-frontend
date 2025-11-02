import React, { useState, useRef } from "react";

function ImagePickerBox() {
  const [image, setImage] = useState(null);
  const fileInputRef = useRef(null);

  const handleBoxClick = () => {
    fileInputRef.current.click(); // Khi click vào box → mở chọn ảnh
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file); // Tạo URL tạm cho ảnh
      setImage(imageUrl);
    }
  };

  return (
    <div>
      {/* input ẩn */}
      <input
        type="file"
        accept="image/*"
        ref={fileInputRef}
        onChange={handleFileChange}
        className="hidden"
      />

      {/* khung hiển thị ảnh */}
      <div
        onClick={handleBoxClick}
        className="w-[268px] h-[315px] border-2 border-dashed border-gray-400 rounded-lg flex items-center justify-center cursor-pointer overflow-hidden hover:border-[#7C4F2A] transition mt-[30px]"
      >
        {image ? (
          <img
            src={image}
            alt="Selected"
            className="object-cover w-full h-full"
          />
        ) : (
          <span className="text-gray-500 text-sm">Click to upload image</span>
        )}
      </div>
    </div>
  );
}

export default ImagePickerBox;
