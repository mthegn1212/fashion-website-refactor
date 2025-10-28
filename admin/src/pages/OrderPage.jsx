import { useQuery } from "@tanstack/react-query";
import Spinner from "../components/common/Spinner";
// import { OrderManagement } from "@/components/order_component/OrderManagement";
import { orderService } from "@/services/ordersService";

const ProductPage = () => {
  const { getAllOrder } = orderService;

  const { data, isLoading } = useQuery({
    queryKey: ["orders"],
    queryFn: getAllOrder,
    staleTime: 1000 * 60 * 5,
  });

  if (isLoading) return <Spinner />;
  //   return <OrderManagement data={data} />;
  return (
    <>
      {" "}
      <div>OKe</div>
    </>
  );
};

export default ProductPage;
