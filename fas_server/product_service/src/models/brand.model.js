import mongoose from "mongoose";

const BrandSchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true },
  description: {type: String},
  avt: {type: String}
});

const Brand = mongoose.model("Brand", BrandSchema);

export default Brand;