"use client";
import { useEffect } from "react";
import { useCrudTodo } from "../../../../../hooks/useCrudTodo";
import ProductsBlock from "../../../../entities/productsBlock/ProductsBlock";
import scss from "./products.module.scss";

export default function Products() {
  const { data, useGetProducts } = useCrudTodo();
  useEffect(() => {
    useGetProducts();
  }, []);
  return (
    <div className={scss.container}>
      <div className="container">
        <div className={scss.mainContainer}>
          <div className={scss.productsList}>
            {data.map((item , idx) => (
              <ProductsBlock key={idx} product={item} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
