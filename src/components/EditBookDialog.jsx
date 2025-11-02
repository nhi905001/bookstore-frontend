import React, { useState } from "react";
import TextField from "@mui/material/TextField";
import ClearIcon from "@mui/icons-material/Clear";
import { styled } from "@mui/material/styles";
import ImagePickerBox from "./ImagePickerBox";
import Button from "@mui/material/Button";

const CustomTextField = styled(TextField)({
  width: "350px",
  marginTop: "30px",
  "& .MuiInputBase-input": {
    color: "#7C4F2A",
  },
  "& .MuiFormLabel-root": {
    color: "#7C4F2A",
  },
  "& .MuiInputLabel-root.Mui-focused": {
    color: "#7C4F2A",
  },
  "& .MuiOutlinedInput-root": {
    "& fieldset": {
      borderColor: "#7C4F2A",
    },
    "&:hover fieldset": {
      borderColor: "#7C4F2A !important", // Thêm !important để thắng CSS mặc định
    },
    "&.Mui-focused fieldset": {
      borderColor: "#7C4F2A !important",
    },
  },
});

function EditBookDialog({ isOpen, onClose, product, onUpdate }) {
  const [name, setName] = useState(product ? product.name : "");
  const [author, setAuthor] = useState(product ? product.author : "");
  const [image, setImage] = useState(product ? product.image : "");
  const [description, setDescription] = useState(
    product ? product.description : ""
  );
  const [price, setPrice] = useState(product ? product.price : "");

  return (
    <div
      className={`${
        isOpen ? "block" : "hidden"
      } p-5 bg-black/60 shadow-lg fixed z-100 w-full h-full top-0 left-0 flex items-center justify-center`}
    >
      <div className="w-[500px] h-[600px] bg-white rounded-lg px-7 py-5 flex flex-col">
        <div className="flex items-center justify-between">
          <span className="text-2xl text-[#7C4F2A]">Edit Book</span>
          <ClearIcon
            sx={{
              cursor: "pointer",
            }}
            onClick={onClose}
          />
        </div>
        <div className="flex items-center flex-col">
          <div className="flex justify-between">
            <div className="flex flex-col">
              <CustomTextField
                id="bookTitle"
                label="Title"
                variant="outlined"
                value={name}
                onChange={(e) => setName(e.target.value)}
                sx={{}}
              />
              <CustomTextField
                id="authors"
                label="Authors"
                variant="outlined"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
              />
              <CustomTextField
                id="description"
                label="Description"
                variant="outlined"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
              <CustomTextField
                id="price"
                label="Price"
                variant="outlined"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
              />
              <CustomTextField
                id="image"
                label="Image URL"
                variant="outlined"
                value={image}
                onChange={(e) => setImage(e.target.value)}
              />
            </div>
          </div>
          <div className="flex items-center justify-center mt-8 gap-10">
            <Button
              id="addBookButton"
              variant="contained"
              sx={{
                backgroundColor: "#7C4F2A",
                color: "#FFFFFF",
              }}
              onClick={() => {
                onUpdate(product._id, {
                  name,
                  image,
                  author,
                  description,
                  price,
                });
                onClose();
              }}
            >
              Edit Book
            </Button>
            <Button
              id="cancelButton"
              variant="outlined"
              sx={{
                border: "1px solid #7C4F2A",
                color: "#7C4F2A",
              }}
              onClick={onClose}
            >
              Cancel
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default EditBookDialog;
