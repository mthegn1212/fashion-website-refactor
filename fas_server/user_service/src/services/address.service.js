import User from "../models/user.model.js";
import Address from "../models/address.model.js";

// ---------- ADDRESS LOGIC ----------
const addAddress = async (userId, addressData) => {
  if (addressData.isDefault) {
    await Address.updateMany({ user_id: userId }, { isDefault: false });
  }
  return await Address.create({ user_id: userId, ...addressData });
};

const getAddresses = async (userId) => {
  return await Address.find({ user_id: userId });
};

const updateAddress = async (addressId, addressData) => {
  if (addressData.isDefault) {
    const address = await Address.findById(addressId);
    if (address) {
      await Address.updateMany(
        { user_id: address.user_id },
        { isDefault: false }
      );
    }
  }
  return await Address.findByIdAndUpdate(addressId, addressData, { new: true });
};

const deleteAddress = async (addressId) => {
  return await Address.findByIdAndDelete(addressId);
};

const setDefaultAddress = async (userId, addressId) => {
  await Address.updateMany({ user_id: userId }, { isDefault: false });
  return await Address.findByIdAndUpdate(
    addressId,
    { isDefault: true },
    { new: true }
  );
};

export default {
  addAddress,
  getAddresses,
  updateAddress,
  deleteAddress,
  setDefaultAddress,
};
