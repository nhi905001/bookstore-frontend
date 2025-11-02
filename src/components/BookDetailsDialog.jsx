import React from "react";
import ClearIcon from "@mui/icons-material/Clear";
import Button from "@mui/material/Button";
import EditBookDialog from "./EditBookDialog";

function BookDetailsDialog({ isOpen, onClose, product, onDelete, onUpdate }) {
  const [editDialog, setEditDialog] = React.useState(false);
  if (!product) return null;
  return (
    <div>
      <div
        className={`${
          isOpen ? "block" : "hidden"
        } p-5 bg-black/60 shadow-lg fixed z-1000 w-full h-full top-0 left-0 flex items-center justify-center`}
      >
        <div className="w-[700px] h-[600px] bg-white rounded-lg px-7 py-5 flex flex-col">
          <div className="flex items-center justify-between">
            <span className="text-2xl text-[#7C4F2A]">Book Details</span>
            <ClearIcon
              sx={{
                cursor: "pointer",
              }}
              onClick={onClose}
            />
          </div>
          <div className="flex justify-between mt-10">
            <div className="w-[300px] h-[450px] overflow-hidden">
              <img
                src={product.image}
                className="object-contain w-full h-full"
              />
            </div>
            <div className="w-[321px] flex flex-col">
              <span className="text-2xl font-bold mb-5 text-justify">
                {product.name}
              </span>
              <span className="text-lg">Author: {product.author}</span>
              <span className="text-lg">
                Description: {product.description}
              </span>
              <div>
                <span className="text-lg">Price: </span>
                <span className="text-[#7C4F2A] font-bold text-xl">
                  {product.price} VND
                </span>
              </div>
              <div className="mt-10 flex gap-4">
                <Button
                  id="addBookButton"
                  variant="contained"
                  sx={{
                    backgroundColor: "#7C4F2A",
                    color: "#FFFFFF",
                  }}
                  onClick={() => setEditDialog(true)}
                >
                  Edit
                </Button>
                <Button
                  id="cancelButton"
                  variant="contained"
                  sx={{
                    backgroundColor: "#FF0000",
                  }}
                  onClick={() => {
                    if (
                      window.confirm(
                        "Are you sure you want to delete this product?"
                      )
                    ) {
                      onDelete(product._id);
                    }
                  }}
                >
                  Delete
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <EditBookDialog
        isOpen={editDialog}
        onClose={() => setEditDialog(false)}
        product={product}
        onUpdate={onUpdate}
      />
    </div>
  );
}

export default BookDetailsDialog;
