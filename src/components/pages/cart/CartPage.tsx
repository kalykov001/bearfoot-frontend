import CartBlock from "../../entities/cartBlock/CartBlock";
import scss from "./cartPage.module.scss";
import { FaArrowRightLong } from "react-icons/fa6";

export default function CartPage() {
  return (
    <div className={scss.container}>
      <div className="container">
        <div className={scss.mainContainer}>
          <div className={scss.mainCart}>
            <h1>Your cart</h1>
            <div className={scss.countinue}>
              <a href="/">Continue shopping </a>
              <span>
                <FaArrowRightLong />
              </span>{" "}
            </div>
          </div>
          <div className={scss.title}>
            <p>PRODUCT</p>
            <div className={scss.titleRight}>
              <p>QUANTITY</p>
              <p>TOTAL</p>
            </div>
          </div>
          <div className={scss.list}>
            <CartBlock />
            <CartBlock />
            <CartBlock />
            <CartBlock />
            <CartBlock />
            <CartBlock />
            <CartBlock />
          </div>
        </div>
      </div>
    </div>
  );
}
