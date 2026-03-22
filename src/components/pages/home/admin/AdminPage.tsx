"use client";
import { useForm } from "react-hook-form";
import scss from "./adminPage.module.scss";
import { useCrudTodo } from "../../../../hooks/useCrudTodo";
import axios from "axios";
interface IData {
  id: number;
  title: string;
  price: number;
  category: string;
  description: string;
  image: FileList ;
}
export default function AdminPage() {
  const { handleSubmit, reset, register } = useForm<IData>();
  const { postProduct } = useCrudTodo();
  const handledData = async (data: IData) => {
    const formData = new FormData();
    formData.append("title", data.title);
    formData.append("price", String(data.price));
    formData.append("category", data.category);
    formData.append("description", data.description);
    formData.append("image", data.image[0]);
    try {
      const response = await axios.post(
        "http://localhost:5000/products",
      );
    } catch (error: any) {
      console.log(error.message);
    }
     await postProduct(formData);
    reset();
  };
  return (
    <div className={scss.container}>
      <div className="container">
        <div className={scss.mainContainer}>
          <form onSubmit={handleSubmit(handledData)} className={scss.created}>
            <input
              {...register("title")}
              type="text"
              placeholder="Products Title"
            />
            <input
              {...register("price")}
              type="number"
              placeholder="Products price"
            />
            <input
              {...register("category")}
              type="text"
              placeholder="Products category"
            />
            <input
              {...register("description")}
              type="text"
              placeholder="Products description"
            />
            <input {...register("image")} type="file" placeholder="URL Image" />

            <button type="submit">Create</button>
          </form>
        </div>
      </div>
    </div>
  );
}
