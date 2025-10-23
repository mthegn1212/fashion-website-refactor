import { useState } from "react";
import { ChevronRight, ChevronDown } from "lucide-react";

const FilterSection = ({ title, options, type = "checkbox" }) => {
  const [open, setOpen] = useState(true);

  return (
    <div className="mb-6 border-b border-gray-200 pb-4">
      {/* Header */}
      <div
        className="flex justify-between items-center px-2 py-2 cursor-pointer hover:bg-gray-50 rounded-md transition-colors"
        onClick={() => setOpen(!open)}
      >
        <h3 className="font-semibold text-gray-800">{title}</h3>
        {open ? <ChevronDown size={18} /> : <ChevronRight size={18} />}
      </div>

      {/* Content */}
      {open && (
        <div className="mt-3 px-2 space-y-2">
          {options &&
            options.map((opt, idx) => (
              <label
                key={idx}
                className="flex items-center gap-2 cursor-pointer hover:bg-gray-50 p-2 rounded-md transition-colors"
              >
                <input
                  type={type}
                  name={title}
                  value={opt.value || opt.name}
                  className="w-4 h-4 accent-pink-600 cursor-pointer"
                />
                {/* Nếu có color thì hiển thị ô màu */}
                <span className="flex items-center gap-2 text-gray-700">
                  {opt.name}
                  {opt.color && (
                    <span
                      className="w-5 h-5 rounded-full border-2 border-gray-300 shadow-sm"
                      style={{ backgroundColor: opt.color }}
                    ></span>
                  )}
                </span>
              </label>
            ))}
        </div>
      )}
    </div>
  );
};
export default FilterSection;
