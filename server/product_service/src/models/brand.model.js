const mongoose = require('mongoose');

const BrandSchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true },
  description: String,
});

const Brand = mongoose.model("Brand", BrandSchema);

export default Brand;