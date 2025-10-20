import api from "./api";
import { toast } from "react-toastify";

export const variantsService = () => {
  const resource = "/api/variants";

  // create accepts either a FormData or an object. callers may pass { data } or the data directly.
  const create = async (payload) => {
    const data = payload && payload.data ? payload.data : payload;
    try {
      const res = await api.post(resource, data);
      return res.data.data;
    } catch (err) {
      toast.error("Failed to create variant: " + (err.message || ""));
      throw err;
    }
  };

  const getByProduct = async (productId) => {
    try {
      const res = await api.get(`${resource}/product/${productId}`);
      return res.data.data;
    } catch (err) {
      toast.error("Failed to fetch variants: " + (err.message || ""));
      throw err;
    }
  };

  const getAll = async () => {
    try {
      const res = await api.get(resource);
      return res.data.data;
    } catch (err) {
      toast.error("Failed to fetch variants: " + (err.message || ""));
      throw err;
    }
  };

  const remove = async (id) => {
    try {
      const res = await api.delete(`${resource}/${id}`);
      return res.data;
    } catch (err) {
      toast.error("Failed to delete variant: " + (err.message || ""));
      throw err;
    }
  };

  return { create, getByProduct, getAll, remove };
};

export default variantsService;
