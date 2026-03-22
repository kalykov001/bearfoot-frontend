"use client";
import { useEffect } from "react";
import { useCrudTodo } from "../../../hooks/useCrudTodo";
import ProductsCard from "../../entities/productsCard/ProductsCard";
import scss from "./products.module.scss";

export default function Products() {
  const { data, useGetProducts } = useCrudTodo();

  useEffect(() => {
    useGetProducts();
    console.log("he");
  }, []);
  return (
    <div className={scss.container}>
      <div className="container">
        <div className={scss.mainContainer}>
          <p>
            Bearfoot redefines minimalist footwear with high-performance
            barefoot shoes and boots for various activities. From strength
            training sneakers to everyday casual shoes, and rugged outdoor
            boots, our footwear supports natural movement without compromise.
            Each pair features a wide toe-box, zero-drop platform, and flexible
            design for balance, stability, and optimal foot function.
          </p>
          <nav className={scss.btns}>
            <button>SHOES</button>
            <button>BOTS</button>
          </nav>
          <div className={scss.productList}>
            {data?.map((item) => (
              <ProductsCard key={item.id} product={item} />
            ))}
          </div>
          <a>VIEW ALL</a>
        </div>
      </div>
    </div>
  );
}
