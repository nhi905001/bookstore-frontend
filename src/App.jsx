import "./App.css";
import TextField from "@mui/material/TextField";
import BookCard from "./components/BookCard";
import AddIcon from "@mui/icons-material/Add";
import { useEffect, useState } from "react";
import AddBookDialog from "./components/AddBookDialog";
import BookDetailsDialog from "./components/BookDetailsDialog";

import SearchIcon from "@mui/icons-material/Search";
import {
  getProducts,
  // getProductById,
  getProductByName,
  createProduct,
  updateProduct,
  deleteProduct,
} from "./api/productService";

function App() {
  const [openDialog, setOpenDialog] = useState(null);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [products, setProducts] = useState([]);
  const [keyword, setKeyword] = useState("");

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const res = await getProducts();
    setProducts(res.data);
  };

  // const handleDelete = async (id) => {
  //   await deleteProduct(id);
  //   loadData();
  // };
  return (
    <>
      {/* Header */}
      <div className="flex justify-between bg-[#7C4F2A] py-7 px-20 text-white items-center">
        <span className="text-3xl font-bold text-[#FFFFFF]">Book Store</span>
        <div className="flex items-center">
          <TextField
            id="outlined-basic"
            label="Search Book..."
            variant="outlined"
            sx={{ position: "relative" }}
            onChange={(e) => setKeyword(e.target.value)}
            value={keyword}
          />
          <SearchIcon
            sx={{
              position: "absolute",
              color: "#E9D8A6",
              marginLeft: "360px",
              fontSize: "30px",
              cursor: "pointer",
            }}
            onClick={() =>
              getProductByName(keyword).then((res) => {
                setProducts(res.data);
                console.log(products);
              })
            }
          />
        </div>
      </div>

      {/* Main Content */}
      <div className="flex flex-col px-20 py-10 bg-[#E9D8A6]">
        <span className="text-3xl font-bold text-[#7C4F2A]">All Books</span>
        <div className="grid grid-cols-5 gap-x-4 gap-y-7 py-7">
          {products.map((product) => (
            <div>
              <BookCard
                onOpenDetails={() => setSelectedProduct(product)}
                product={product}
              />
            </div>
          ))}
          <BookDetailsDialog
            isOpen={!!selectedProduct}
            onClose={() => setSelectedProduct(null)}
            product={selectedProduct}
            onDelete={async (id) => {
              await deleteProduct(id);
              loadData();
              setSelectedProduct(null);
            }}
            onUpdate={async (id, data) => {
              await updateProduct(id, data);
              loadData();
              setSelectedProduct(null);
            }}
          />
          <div
            className="w-[300px] h-[420px] shadow-md p-2 rounded-lg flex items-center justify-center flex-col bg-[#e4e4e4] px-5 cursor-pointer"
            onClick={() => setOpenDialog("add")}
          >
            <AddIcon sx={{ fontSize: "80px", color: "grey" }} />
            <span className="text-gray-500">Add new book</span>
          </div>
          <AddBookDialog
            isOpen={openDialog === "add"}
            onClose={() => setOpenDialog(null)}
            onAdd={async (data) => {
              await createProduct(data);
              loadData();
              setOpenDialog(null);
            }}
          />
        </div>
      </div>
    </>
  );
}

export default App;
