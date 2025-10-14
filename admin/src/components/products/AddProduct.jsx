import { useState } from "react";
import { toast } from "react-toastify";
import { categoriesService } from "../../services/categoriesService";
import { ProductsService } from "../../services/productService";
import { brandsService } from "../../services/brandsService";
import ImageForm from "./ImageForm";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useContext } from "react";
import { ShopContext } from "../../context/ShopContext";
import Spinner from "../common/Spinner";
import ProductGeneral from "./ProductGeneral";
import { IoMdAddCircle } from "react-icons/io";
import ProductOptions from "./ProductOptions";
import PricingAndStock from "./PricingAndStock";
import ProductCategory from "./ProductCategory";

const AddProduct = ({ setShowAddModal }) => {
  const { createProduct } = ProductsService();

  const [form, setForm] = useState({
    name: "",
    barcode: "",
    category: "",
    brand: "",
    price: "",
    cost: "",
    stock: "",
    warrantyMonths: "",
    description: "",
    bestseller: false,
    images: [],
  });
  const [images, setImages] = useState([]);
  const maxImage = 5;

  const queryClient = useQueryClient();
  const addProduct = useMutation({
    mutationFn: createProduct,
    onSuccess: (res) => {
      if (res.success) {
        toast.success("Product added!");
        queryClient.invalidateQueries("products");
        setShowAddModal(false);
      } else {
        toast.error(res.message);
      }
    },
    onError: (err) => {
      toast.error(err.message);
    },
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (images.length === 0) {
      toast.error("Must have least 1 image!");
      return;
    }
    console.log(images);

    // if (form.brand == "") {
    //   form.brand = brands[0]._id;
    // }

    // if (formDataToSend.category == "") {
    //   formDataToSend.category = categories[0]._id;
    // }

    // Chuẩn bị form data để gửi
    const formDataToSend = {
      ...form,
      images: images,
    };

    const formData = new FormData();
    Object.entries(formDataToSend).forEach(([key, value]) => {
      if (key === "images") {
        value.forEach((img) => formData.append("images", img));
      } else {
        formData.append(key, value);
      }
    });

    addProduct.mutate({ data: formData });
  };

  return (
    <>
      <div className="fixed inset-0 z-50  flex items-center justify-center bg-black/40 backdrop-blur-sm">
        <div className="absolute inset-0 cursor-pointer" />
        <div className="relative w-full max-w-5xl h-[90vh] mt-10 rounded-2xl shadow-2xl border border-gray-300 bg-white flex flex-col overflow-hidden">
          <div className="flex flex-col flex-1 overflow-y-auto hide-scrollbar p-6">
            <h2 className="text-2xl text-left font-bold inline-flex gap-1 items-center">
              <IoMdAddCircle />
              Add new product
            </h2>

            <div
              onClick={() => setShowAddModal(false)}
              className="absolute top-4 right-6 cursor-pointer hover:scale-110"
            >
              X
            </div>
            <form
              onSubmit={handleSubmit}
              className="pt-2 flex sm:flex-row flex-col  gap-2 pb-10"
              // flex-wrap
            >
              {/* left side */}
              <div className="flex flex-col bg-gray-100 rounded-2xl w-full sm:w-2/3 ">
                {/* products code and name and descrip tion*/}
                <ProductGeneral handleChange={handleChange} form={form} />
                <ProductOptions handleChange={handleChange} form={form} />
                <PricingAndStock handleChange={handleChange} form={form} />
              </div>
              {/* right side */}
              <div className="flex bg-gray-100 rounded-2xl  flex-col  w-full sm:w-1/3 p-5">
                {/* <!-- Image gallery --> */}
                <div className="h-2/3">
                  <ImageForm images={images} setImages={setImages} />
                </div>

                <ProductCategory handleChange={handleChange} form={form} />

                {addProduct.isPending && <Spinner />}
                <button
                  type="submit"
                  className="mt-10 w-full items-center  rounded-lg border focus:border-pink-400 bg-gradient-to-r  px-8 py-3 text-base font-semibold text-white shadow-lg  hover:bg-pink-600 bg-pink-500 focus:ring-2  focus:ring-offset-2 focus:outline-none transition-all duration-150"
                >
                  Add to bag
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default AddProduct;
