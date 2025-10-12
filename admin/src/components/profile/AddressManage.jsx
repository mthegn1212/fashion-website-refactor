import { useMutation, useQuery } from "@tanstack/react-query";
import { MapPin, PlusCircle } from "lucide-react";
import { useState } from "react";
import Spinner from "../Spinner";
import { userService } from "../../service/userService";
import { toast } from "react-toastify";

const AddressManage = ({ user_id }) => {
  const { getUserAddress, addAddress } = userService();
  const [editingAddressIndex, setEditingAddressIndex] = useState(-1);
  const [isAddingAddress, setIsAddingAddress] = useState(false);
  const [addressDraft, setAddressDraft] = useState({
    label: "",
    detail: "",
    phone: "",
    isDefault: false,
  });

  const { data: addressData, isLoading } = useQuery({
    queryKey: ["address"],
    queryFn: () => getUserAddress(user_id),
  });

  const { addMutate, AddPending } = useMutation({
    mutationFn: addAddress,
    onSuccess: (res) => {
      toast.success("Add successfully!");
    },
    onError: () => {
      toast.error("Add successfully!");
    },
  });

  const saveAddress = () => {
    if (
      addressDraft.label === "" ||
      addressDraft.detail === "" ||
      addressDraft.phone === ""
    ) {
      toast.warning("Hãy nhập đầy đủ thông tin!");
      return;
    }
    addMutate(addressDraft);
    setIsAddingAddress(false);
    setAddressDraft({ label: "", text: "", phone: "", isDefault: false });
  };

  // const editAddress = (index) => {
  //   const a = userInfo.addresses[index];
  //   setAddressDraft({
  //     label: a.label || "",
  //     text: a.text || a.address || "",
  //     phone: a.phone || "",
  //     isDefault: !!a.isDefault,
  //   });
  //   setEditingAddressIndex(index);
  //   setIsAddingAddress(true);
  // };

  // const deleteAddress = (index) => {
  //   const addresses = [...(userInfo.addresses || [])];
  //   addresses.splice(index, 1);
  //   setUserInfo((s) => ({ ...s, addresses }));
  // };

  // const setDefaultAddress = (index) => {
  //   const addresses = (userInfo.addresses || []).map((a, i) => ({
  //     ...a,
  //     isDefault: i === index,
  //   }));
  //   setUserInfo((s) => ({ ...s, addresses }));
  // };

  return (
    <>
      {isLoading && <Spinner />}
      <div className="group lg:col-span-2">
        <div className="flex flex-row justify-between">
          <label className="flex items-center space-x-2 text-sm font-semibold text-gray-700 mb-3">
            <MapPin className="w-4 h-4 text-indigo-600" />
            <span>Địa chỉ</span>
          </label>
          <div className="flex">
            <button
              type="button"
              onClick={() => {
                setIsAddingAddress(!isAddingAddress);
                setAddressDraft({
                  label: "",
                  detail: "",
                  phone: "",
                  isDefault: false,
                });
                // setEditingAddressIndex(-1);
              }}
              className="inline-flex items-center gap-2 px-3 py-2 hover:bg-gray-300 bg-indigo-50 text-indigo-700 rounded-md"
            >
              <PlusCircle className="w-4 h-4" /> Thêm địa chỉ mới
            </button>
          </div>
        </div>
        {addressData && (
          <div className="space-y-4">
            {Object.keys(addressData).length === 0 && (
              <div className="text-sm text-gray-500">Chưa có địa chỉ nào.</div>
            )}

            {addressData.length > 0 ? (
              addressData.map((addr, idx) => (
                <div
                  key={addr._id || addr.id || idx}
                  className="p-3 rounded-xl border border-gray-200 shadow-sm bg-gradient-to-r from-gray-50 to-white flex items-start justify-between hover:shadow-md transition-shadow duration-200"
                >
                  <div>
                    <div className="font-semibold text-gray-800">
                      {addr.label || `Địa chỉ ${idx + 1}`}
                    </div>

                    <div className="text-sm text-gray-600 mt-1">
                      {addr.detail || "Chưa có mô tả địa chỉ"}
                    </div>

                    {addr.phone && (
                      <div className="text-sm text-gray-500 mt-1">
                        SĐT: {addr.phone}
                      </div>
                    )}

                    {addr.isDefault && (
                      <div className="inline-block mt-2 px-2 py-1 text-xs bg-indigo-100 text-indigo-700 rounded-full">
                        Mặc định
                      </div>
                    )}
                  </div>

                  <div className="flex flex-col items-end space-y-2">
                    <div className="flex space-x-2">
                      <button
                        type="button"
                        onClick={() => setDefaultAddress(addr._id || idx)}
                        className="p-2 rounded-md bg-green-50 text-green-600 hover:bg-green-100"
                        title="Đặt làm mặc định"
                      >
                        <Check className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => editAddress(addr._id || idx)}
                        className="p-2 rounded-md bg-blue-50 text-blue-600 hover:bg-blue-100"
                        title="Chỉnh sửa"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteAddress(addr._id || idx)}
                        className="p-2 rounded-md bg-red-50 text-red-600 hover:bg-red-100"
                        title="Xóa"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center text-gray-500 py-6 italic">
                Chưa có địa chỉ nào
              </div>
            )}

            {isAddingAddress && (
              <div className="p-4 border rounded-lg bg-white">
                <div className="mt-3 space-y-3">
                  <input
                    type="text"
                    value={addressDraft.label}
                    onChange={(e) =>
                      setAddressDraft((s) => ({
                        ...s,
                        label: e.target.value,
                      }))
                    }
                    placeholder="Tên địa chỉ (ví dụ: Nhà, Cơ quan)"
                    className="w-full px-3 py-2 border rounded"
                  />
                  <textarea
                    rows={3}
                    value={addressDraft.detail}
                    onChange={(e) =>
                      setAddressDraft((s) => ({
                        ...s,
                        text: e.target.value,
                      }))
                    }
                    placeholder="Địa chỉ chi tiết ví dụ: 12 Nguyễn Huệ, Quận 1, Hồ Chí Minh, Việt Nam"
                    className="w-full px-3 py-2 border rounded"
                  />
                  <input
                    type="tel"
                    value={addressDraft.phone}
                    onChange={(e) =>
                      setAddressDraft((s) => ({
                        ...s,
                        phone: e.target.value,
                      }))
                    }
                    placeholder="Số điện thoại"
                    className="w-full px-3 py-2 border rounded"
                  />
                  <div className="flex items-center justify-between">
                    <label className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        checked={addressDraft.isDefault}
                        onChange={(e) =>
                          setAddressDraft((s) => ({
                            ...s,
                            isDefault: e.target.checked,
                          }))
                        }
                      />
                      <span className="text-sm">Đặt làm mặc định</span>
                    </label>
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setIsAddingAddress(false);
                          //   setEditingAddressIndex(-1);
                          setAddressDraft({
                            label: "",
                            detail: "",
                            phone: "",
                            isDefault: false,
                          });
                        }}
                        className="px-3 py-2 rounded bg-gray-100"
                      >
                        Hủy
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          saveAddress();
                        }}
                        className="px-3 py-2 rounded bg-indigo-600 text-white"
                      >
                        Lưu
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </>
  );
};

export default AddressManage;
