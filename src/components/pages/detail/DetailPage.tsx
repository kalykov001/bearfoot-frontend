"use client";
import { useParams, useRouter } from "next/navigation";
import scss from "./detailPage.module.scss";
import { useCrudTodo } from "../../../hooks/useCrudTodo";
import { useEffect, useState } from "react";
import { IoMdArrowDropdown } from "react-icons/io";
import { IoMdArrowDropup } from "react-icons/io";
import { useCart } from "../../../hooks/useCart";
export default function DetailPage() {
  const { id } = useParams();
  const { detail, useGetOneProduct, useGetProducts } = useCrudTodo();
  const [openDesc, setOpenDesc] = useState(false);
  useEffect(() => {
    useGetOneProduct(Number(id));
  }, [id]);
  const { push } = useRouter();
  return (
    <div className={scss.container}>
      <div className="container">
        <div className={scss.mainContainer}>
          <div className={scss.image}>
            <img  src={`http://localhost:5000/uploads/${detail?.image}`} alt="" />
            <div className={scss.twoImg}>
              <img  className={scss.side}
                src= {`http://localhost:5000/uploads/${detail?.image}`}
                alt=""
              />
              <img  
                src={`http://localhost:5000/uploads/${detail?.image}`}
                alt=""
              />
            </div>
            <div className={scss.twoImg}>
              <img  className={scss.foot} 
                src={`http://localhost:5000/uploads/${detail?.image}`}
                alt=""
              />
              <img className={scss.footSide}
                src={`http://localhost:5000/uploads/${detail?.image}`}
                alt=""
              />
            </div>
          </div>

          <div className={scss.detailTitle}>
            <div className={scss.review}>
              <span>★★★★★</span>
              <p>(28)</p>
            </div>
            <div className={scss.nameProducts}>
              <h1>{detail?.title}</h1>
              <h3>PERFORMANCE BAREFOOT TRAINING SNEAKER</h3>
            </div>
            <div className={scss.features}>
              <h4>Natural Shape</h4>
              <h4>Zero-Drop Design</h4>
              <h4>Flexible Materials</h4>
            </div>
            <div className={scss.selectBtns}>
              <div className={scss.optionGroup}>
                <button>SUEDE</button>
                <button>CANVAS</button>
              </div>

              <div className={scss.optionGroup}>
                <button>LOW-TOP</button>
                <button>HIGH-TOP</button>
              </div>

              <div className={scss.optionGroup}>
                <button>GEN 1</button>
                <button>GEN 2</button>
              </div>
            </div>
            <div className={scss.cardImage}>
              <div className={scss.card}>
                <img src={`http://localhost:5000/uploads/${detail?.image}`} alt="" />
                <h4>{detail?.title}</h4>
                <p>лв{detail?.price}.00 KGS</p>
              </div>
              <div className={scss.card}>
                <img
                  src="https://bearfoot.store/cdn/shop/files/ursus-sltg1-ice-grey-3-mens-4-5-womens-shoe-858.webp?v=1763498806&width=823"
                  alt=""
                />
                <h4>Ursus</h4>
                <p>лв10,400.00 KGS</p>
              </div>
            </div>
            <div className={scss.size}>
              <p>SIZE</p>
              <select>
                <option value="35">35 EU</option>
                <option value="36">36 EU</option>
                <option value="37">37 EU</option>
                <option value="38">38 EU</option>
                <option value="39">39 EU</option>
                <option value="40">40 EU</option>
                <option value="41">41 EU</option>
                <option value="42">42 EU</option>
                <option value="43">43 EU</option>
                <option value="44">44 EU</option>
                <option value="45">45 EU</option>
                <option value="46">46 EU</option>
              </select>
            </div>
            <h3>лв {detail?.price}.00 KGS</h3>
            <button className={scss.toCart}>ADD TO CART</button>
            <button onClick={() => push("/")} className={scss.buyBtn}>
              Buy with shop
            </button>
            <div className={scss.descriptionBlock}>
              <div
                className={scss.descriptionHeader}
                onClick={() => setOpenDesc(!openDesc)}
              >
                <h4>DESCRIPTION</h4>
                <span>{openDesc ? <IoMdArrowDropup/> : <IoMdArrowDropdown/>}</span>
              </div>

              {openDesc && (
                <p className={scss.description}>{detail?.description}</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
