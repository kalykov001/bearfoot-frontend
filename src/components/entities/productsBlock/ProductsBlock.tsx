"use client";
import { useRouter } from "next/navigation";
import scss from "./productsBlock.module.scss";
import { useCrudTodo } from "../../../hooks/useCrudTodo";
interface ProductProps {
  product: Product;
}
interface Product {
  title: string;
  id: number
  price: number;
  category: string;
  description: string;
  image: string;
}
const ProductsBlock = ({ product }: ProductProps) => {
  const {deleteProduct  , useGetOneProduct} = useCrudTodo()
  const { push } = useRouter();
  return (
    <div className={scss.cardGlobal}>
      <div className={scss.card}>
        <img src={`http://localhost:5000/uploads/${product?.image}`} alt="" />
        <div className={scss.title}>
          <h3>{product?.title}</h3>
          <h2>{product?.price}.00kgs</h2>
          <p>
            {product?.description.length > 70
              ? product?.description.slice(0, 70) + "..."
              : product?.description}
          </p>
        </div>
      </div>
      <hr className={scss.hr} />
      <div className={scss.control}>
        <button onClick={() => deleteProduct(Number(product.id))}>Delete</button>
        <button>Edit</button>
        <button onClick={() => {
          useGetOneProduct(Number(product.id))
           push(`/detail/${product?.id}`)
        }}>Detail</button>
      </div>
    </div>
  );
};

export default ProductsBlock;
