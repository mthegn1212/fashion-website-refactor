import React from "react";
import Title from "../component/Title";
import { assets } from "../assets/assets";
const Contact = () => {
  return (
    <div>
      <div className="text-center border-t text-2xl pt-10">
        <Title text1={"CONTACT"} text2={"US"}></Title>
      </div>
      <div className="my-10 flex flex-col justify-center md:flex-row gap-10 md-28">
        <img
          className="w-full md:max-w-[450px]"
          src={assets.contact_img}
          alt=""
        />
        <div className="flex flex-col justify-center items-start gap-6">
          <p className="font-semibold text-xl text-gray-700">Our Store</p>
          <p className="text-sm font-semibold text-gray-800">
            Ho chi Minh <br /> 186 Street 7 orive
          </p>
          <p className=" text-sm font-semibold text-gray-800">
            Tell: (84)032125115 <br /> Email: Addmin Fover@gmail.com
          </p>
          <p className=" text-sm font-semibold text-gray-600">
            Carcreers at Forever
          </p>
          <p className=" text-sm font-semibold text-gray-700">
            Learn more about our teams and job openings
          </p>
          <button className="hover:bg-amber-400 bg-gray-900 text-white py-2 px-4 rounded-md">
            Explore job
          </button>
        </div>
      </div>
    </div>
  );
};

export default Contact;
