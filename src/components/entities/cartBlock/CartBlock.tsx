import scss from "./cartBlock.module.scss";
import { RiDeleteBinLine } from "react-icons/ri";

const CartBlock = () => {
  return (
    <div className={scss.card}>
      <div className={scss.cartAbout}>
        <img
          src="https://bearfoot.store/cdn/shop/files/ursus-shtg2-smoke-shoe-gray-suede-high-top-903.webp?v=1767385698&width=823"
          alt=""
        />
        <div className={scss.cartTitle}>
          <h4>Ursus SHTG2 - Smoke</h4>
          <p>9800.00KGS</p>
          <p>Size: 41 EU</p>
        </div>
      </div>
      <div className={scss.edit}>
        <div className={scss.counted}>
         <button>-</button>
          <p>1</p>
         <button>+</button>
        </div>
        <span>
          <RiDeleteBinLine />
        </span>
      </div>
      <p>9800.00 KGS</p>
    </div>
  );
};

export default CartBlock;
