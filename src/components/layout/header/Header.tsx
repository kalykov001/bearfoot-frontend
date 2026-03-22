"use client";
import { useRouter } from "next/navigation";
import scss from "./header.module.scss";
import { CiUser } from "react-icons/ci";
import { MdOutlineAdminPanelSettings } from "react-icons/md";
import { IoBagOutline } from "react-icons/io5";

export default function Header() {
  const { push } = useRouter();
  return (
    <div className={scss.container}>
      <div className="container">
        <div className={scss.mainContainer}>
          <nav>
            <p onClick={() => push("/shop")}>SHOP</p>
            <p>EDUCATION</p>
            <p onClick={() => push("/navigation")}>NAVIGATION</p>
          </nav>

          <img
            onClick={() => push("/")}
            src="https://bearfoot.store/cdn/shop/files/bearfoot-logo-2-white_3138ece8-4887-4800-b079-057e3e2a118b.png?v=1745953528&width=600"
            alt=""
          />

          <div className={scss.iconsRegister}>
            <button onClick={() => push("/admin")}>
              <MdOutlineAdminPanelSettings />
            </button>
            <button onClick={() => push("/register")}>
              <CiUser />
            </button>
            <button onClick={() => push("/cart")}>
              <IoBagOutline />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
