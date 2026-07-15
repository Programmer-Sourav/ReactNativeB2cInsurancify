import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { loadInsuranceList } from "@/store/slices/insuranceSlice";

export function useInsuranceList({ category } = {}) {
  const dispatch = useDispatch();
  const { list, listStatus } = useSelector((s) => s.insurance);
  const [sort, setSort] = useState("newest");

  useEffect(() => {
    dispatch(loadInsuranceList({ category, sort: sort === "newest" ? undefined : sort }));
  }, [dispatch, category, sort]);

  return { products: list, sort, setSort, isLoading: listStatus === "loading" };
}
