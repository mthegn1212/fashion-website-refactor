import React from "react";
import Title from "../component/Title";
import { assets } from "../assets/assets";
const About = () => {
  return (
    <div>
      <div className="text-2xl text-center pt-8 border-t">
        <Title text1={"ABOUT"} text2={"US"}></Title>
      </div>

      <div className="my-10 flex flex-col md:flex-row gap-16">
        <img
          className="w-full md:max-w-[450px]"
          src={assets.about_img}
          alt=""
        />
        <div className="flex flex-col justify-center gap-6 md:w-2/4 text-gray-400">
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam
            quae, quod, quia, quibusdam quos quas quidem quod quae, quibusdam
            quos quas quidem quod quae, quibusdam quos quas quidem quod quae,
          </p>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Aperiam,
            iusto.
          </p>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Aperiam,
            iusto.
          </p>
        </div>
      </div>
      <div className="text-4xl py-4">
        <Title text1={"WHY"} text2={"CHOOSE US"}></Title>
      </div>
      <div className="flex flex-col md:flex-row text-sm mb-20">
        <div className="border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5">
          <b>Quality Assurances:</b>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Nobis
            nostrum, aliquam sapiente qui fuga perspiciatis similique ipsum nemo
            voluptatibus minima.
          </p>
        </div>
        <div className="border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5">
          <b>Convenience:</b>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Nobis
            nostrum, aliquam sapiente qui fuga perspiciatis similique ipsum nemo
            voluptatibus minima.
          </p>
        </div>
        <div className=" border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5 ">
          <b>Exceptional customer service:</b>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Nobis
            nostrum, aliquam sapiente qui fuga perspiciatis similique ipsum nemo
            voluptatibus minima.
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;
