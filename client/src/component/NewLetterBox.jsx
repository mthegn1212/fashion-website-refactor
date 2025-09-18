import React from "react";

const NewLetterBox = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
  };
  return (
    <div className="text-center">
      <p className="text-2xl font-semibold ">Subscribe now and get 20% off</p>
      <p className="text-sm text-gray-500">
        Lorem ipsum dolor sit amet consectetur, adipisicing elit. Numquam
        perspiciatis officiis culpa temporibus iste at ipsam minus dolor
        eligendi vero, ut esse est repellendus possimus ipsa et minima
        dignissimos rem.
      </p>
      <form
        onSubmit={handleSubmit}
        className="w-full sm:w-1/2 flex items-center gap-3 mx-auto my-6 border pl-3"
      >
        <input
          className="w-full sm:flex-1 outline-none"
          type="text"
          placeholder="Enter your email"
          required
        />
        <button
          type="submit"
          className="w-full sm:w-auto sm:flex-initial bg-black text-white p-2"
        >
          Subscribe
        </button>
      </form>
    </div>
  );
};

export default NewLetterBox;
