import scss from "./footer.module.scss";
import { RiPokerHeartsLine } from "react-icons/ri";
import { FaInstagram } from "react-icons/fa";
import { FaFacebook } from "react-icons/fa";
import { FaYoutube } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

export default function Footer() {
  return (
    <div className={scss.container}>
      <div className="container">
        <div className={scss.mainContainer}>
          <h3 className={scss.star} style={{ textAlign: "center" }}>
            {" "}
            <span>★★★★★</span> | 3,428 reviews
          </h3>
          <div className={scss.bigAbout}>
            <div className={scss.footerAbout}>
              <h2>SUBSCRIBE TO EMAILS</h2>
              <input
                type="text"
                placeholder="Email                                 >"
              />
            </div>

            <div className={scss.iconsSocial}>
              <button
                style={{
                  borderRadius: "20px",
                  background: "blue",
                  display: "flex",
                  alignItems: "center",
                  gap: "13px",
                  color: "white",
                }}
              >
                <RiPokerHeartsLine />
                Follow on shop
              </button>
              <span>
                <FaInstagram />
              </span>
              <span>
                <FaFacebook />
              </span>
              <span>
                <FaYoutube />
              </span>
              <span>
                <FaXTwitter />
              </span>
            </div>
          </div>
          <br />
          <div className={scss.courses}>
            <div className={scss.selectCourses}>
              <h5>Country/region</h5>
              <select>
                <option value="kyrgyztan">kyrgyztan | KGS com</option>
                <option value="usa">United States | USD $</option>
                <option value="canada">Canada | CAD $</option>
                <option value="germany">Germany | EUR €</option>
                <option value="france">France | EUR €</option>
                <option value="japan">Japan | JPY ¥</option>
                <option value="brazil">Brazil | BRL R$</option>
                <option value="india">India | INR ₹</option>
                <option value="russia">Russia | RUB ₽</option>
                <option value="australia">Australia | AUD $</option>
                <option value="egypt">Egypt | EGP E£</option>
              </select>
            </div>
            <img
              src="https://cheshireponds.co.uk/wp-content/uploads/2020/04/creditcards.png"
              alt=""
            />
          </div>
        </div>
      </div>
    </div>
  );
}
