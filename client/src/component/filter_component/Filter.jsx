import { useState } from "react";
import { MdFilterList } from "react-icons/md";
import { useQuery } from "@tanstack/react-query";
import { ChevronDown, ChevronRight } from "lucide-react";
import { categoriesService } from "../../services/categoriesService";
import FilterSection from "./FilterSection";
const Filter = () => {
  const { getAllCategories } = categoriesService();
  const [open, setOpen] = useState(true);
  const { data: categories } = useQuery({
    queryKey: ["categories"],
    queryFn: getAllCategories,
  });
  const colors = [
    { value: "white", name: "White", color: "#fff" },
    { value: "black", name: "Black", color: "#000" },
    { value: "navy", name: "Navy", color: "#1E3A8A" },
    { value: "blue", name: "Blue", color: "#3B82F6" },
    { value: "green", name: "Green", color: "#22C55E" },
    { value: "beige", name: "Beige", color: "#D1BFA3" },
  ];

  const sizes = [
    { value: "xs", name: "XS" },
    { value: "s", name: "S" },
    { value: "m", name: "M" },
    { value: "l", name: "L" },
    { value: "xl", name: "XL" },
  ];

  return (
    <div>
      <div
        className="inline-flex items-center gap-1 font-bold text-pink-600 mb-6 w-full cursor-pointer"
        onClick={() => setOpen(!open)}
      >
        <MdFilterList className="text-2xl" /> Filter
        {open ? <ChevronDown size={18} /> : <ChevronRight size={18} />}
      </div>

      {open && (
        <div className=" w-42 md:w-64 ">
          <FilterSection title="Màu sắc" options={colors} type="radio" />
          <FilterSection title="Danh mục" options={categories} type="radio" />
          <FilterSection
            title="Giá"
            options={[
              { value: "1", name: "Dưới 200k" },
              { value: "2", name: "Dưới 500k" },
              { value: "3", name: "Dưới 1tr" },
              { value: "4", name: "Trên 1tr" },
            ]}
            type="radio"
          />
          <FilterSection title="Size" options={sizes} type="radio" />

          <button className="mt-6 w-full border border-black py-2 rounded-full hover:bg-black hover:text-white transition-colors duration-200">
            Xoá bộ lọc
          </button>
        </div>
      )}
    </div>
  );
};

export default Filter;
