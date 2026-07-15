import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { loadInsuranceDetail } from "@/store/slices/insuranceSlice";

export function useInsuranceDetail(productId) {
  const dispatch = useDispatch();
  const { current, currentStatus } = useSelector((s) => s.insurance);

  useEffect(() => {
    if (productId) dispatch(loadInsuranceDetail(productId));
  }, [dispatch, productId]);

  return { product: current, isLoading: currentStatus === "loading" };
}
