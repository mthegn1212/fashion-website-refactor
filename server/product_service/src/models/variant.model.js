const mongoose = require('mongoose');

const VariantSchema = new mongoose.Schema({
  product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true }, // FK tới Product
  size: { type: String, required: true },
  color: { type: String, required: true },
  type: { type: String }, // loại áo, ví dụ: thun, sơ mi,...
  price: { type: Number, required: true },
  stock: { type: Number, required: true },
  images: {
    type: [String],
    validate: [arr => arr.length <= 5, 'Variant must have 1-5 images']
  },
});

const Variant = mongoose.model("Variant", VariantSchema);

export default Variant;