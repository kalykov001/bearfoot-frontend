"use client"
import { useEffect } from "react";
import { useCrudTodo } from "../../../hooks/useCrudTodo";
import scss from "./productsCard.module.scss";

interface ProductProps {
  product: Product;
}
interface Product {
  title: string;
  id: number;
  price: number;
  category: string;
  description: string;
  image: string;
}
const ProductsCard = ({ product }: ProductProps) => {

  return (
    <div className={scss.productsCard}>
      <img
        src={`http://localhost:5000/uploads/${product.image}`}
        alt=""
      />
      <div className={scss.title}>
        <h5>{product?.title}</h5>
        <p>{product?.price}.00 KGS</p>
      </div>
    </div>
  );
};

export default ProductsCard;
