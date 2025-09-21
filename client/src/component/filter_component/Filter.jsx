import { ChevronRight, ChevronDown } from "lucide-react";
import { MdFilterList } from "react-icons/md";
import FilterSection from "./FilterSection";
const Filter = () => {
  const categories = [
    { value: "shirt", label: "Áo Sơ Mi" },
    { value: "polo", label: "Áo Polo" },
    { value: "jean", label: "Quần Jean" },
    { value: "dress", label: "Đầm" },
    { value: "belt", label: "Thắt Lưng" },
    { value: "tshirt", label: "Áo Thun" },
  ];

  const colors = [
    { value: "white", label: "White", color: "#fff" },
    { value: "black", label: "Black", color: "#000" },
    { value: "navy", label: "Navy", color: "#1E3A8A" },
    { value: "blue", label: "Blue", color: "#3B82F6" },
    { value: "green", label: "Green", color: "#22C55E" },
    { value: "beige", label: "Beige", color: "#D1BFA3" },
  ];

  const sizes = [
    { value: "s", label: "S" },
    { value: "m", label: "M" },
    { value: "l", label: "L" },
    { value: "xl", label: "XL" },
  ];

  return (
    <>
      <div>
        <div className=" inline-flex items-center gap-1 font-bold text-pink-600 mb-10 w-full">
          <MdFilterList className="text-2xl" /> Filter
          {open ? <ChevronDown size={18} /> : <ChevronRight size={18} />}
        </div>

        <div className="w-64">
          <FilterSection title="Danh mục" options={categories} type="radio" />
          <FilterSection title="Màu sắc" options={colors} type="radio" />
          <FilterSection
            title="Giá"
            options={[
              { value: "4", label: "Dưới 500k" },
              { value: "1", label: "Dưới 1tr" },
              { value: "2", label: "1tr - 2tr" },
              { value: "3", label: "Trên 2tr" },
            ]}
            type="radio"
          />
          <FilterSection title="Size" options={sizes} type="radio" />

          <button className="mt-4 w-full border border-black py-2 rounded-full hover:bg-black hover:text-white transition">
            Xoá
          </button>
        </div>
      </div>
    </>
  );
};

export default Filter;
