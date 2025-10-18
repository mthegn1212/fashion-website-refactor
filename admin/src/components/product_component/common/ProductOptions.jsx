import { useState, useEffect } from "react";

export default function ProductOptions({ handleChange, form }) {
  const sizes = ["XS", "S", "M", "L", "XL", "XXL"];
  const genders = ["Men", "Woman", "Unisex"];

  const [selectedGender, setSelectedGender] = useState(form.gender || "Woman");
  const [selectedSizes, setSelectedSizes] = useState(form.sizes || [sizes[0]]);

  // Update parent form when selections change
  useEffect(() => {
    handleChange({
      target: {
        name: "gender",
        value: selectedGender,
      },
    });
  }, [selectedGender, handleChange]);

  useEffect(() => {
    handleChange({
      target: {
        name: "sizes",
        value: selectedSizes,
      },
    });
  }, [selectedSizes, handleChange]);

  const toggleSize = (size) => {
    setSelectedSizes((prev) =>
      prev.includes(size) ? prev.filter((s) => s !== size) : [...prev, size]
    );
  };
  return (
    <div className="p-6 shadow-sm border flex justify-between flex-wrap sm:flex-row border-gray-300">
      {/* Size Section */}
      <div className="mb-6">
        <h3 className="font-semibold">Size</h3>
        <p className="text-sm text-gray-400 mb-2">Pick Available Sizes</p>
        <div className="flex gap-3 flex-wrap">
          {sizes.map((size) => (
            <button
              type="button"
              key={size}
              onClick={() => toggleSize(size)}
              className={`px-2 py-1 rounded-md border 
            ${
              selectedSizes.includes(size)
                ? "bg-pink-300 border-pink-400 text-black"
                : "bg-gray-100 border-gray-300 text-gray-600"
            }`}
            >
              {size}
            </button>
          ))}
        </div>
      </div>
      {/* Gender Section */}
      <div>
        <h3 className="font-semibold">Gender</h3>
        <p className="text-sm text-gray-400 mb-2">Pick Available Gender</p>
        <div className="flex gap-6">
          {genders.map((gender) => (
            <button
              type="button"
              key={gender}
              onClick={() => setSelectedGender(gender)}
              className="flex items-center gap-2 text-gray-700"
            >
              <span
                className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                  selectedGender === gender
                    ? "border-pink-500"
                    : "border-pink-400"
                }`}
              >
                {selectedGender === gender && (
                  <span className="w-3 h-3 rounded-full bg-pink-400"></span>
                )}
              </span>
              {gender}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
