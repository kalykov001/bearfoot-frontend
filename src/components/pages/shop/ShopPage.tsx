import scss from "./shopPage.module.scss";

export default function ShopPage() {
  return (
    <div className={scss.container}>
      <div className="container">
        <div className={scss.mainContainer}>
          <div className={scss.control}>
            <h1>ALL PRODUCTS</h1>
            <input type="text" placeholder="Search a product" />
            <div className={scss.btnsCategory}>
              <button>NEW</button>
              <button>BEST SELLERS</button>
              <button>SHOES</button>
              <button>BOOTS</button>
              <button>ACCESSORIES</button>
              <button>SOCKS</button>
              <button>SHOE CARE</button>
              <button>MERCHANDISE</button>
              <button>KIDS</button>
              <button>GIFT CARDS</button>
            </div>
          </div>
          <div className={scss.list}>
            <div className={scss.card}>
              <div className={scss.imgName}>
                <img
                  src="https://bearfoot.store/cdn/shop/files/ursus-shtg2-smoke-shoe-gray-suede-high-top-903.webp?v=1767385698&width=823"
                  alt=""
                />
                <h3>Ursus SHTG2 - Smoke</h3>
              </div>
              <p>лв11,300.00 KGS</p>
            </div>
              <div className={scss.card}>
              <div className={scss.imgName}>
                <img
                  src="https://bearfoot.store/cdn/shop/files/ursus-shtg2-smoke-shoe-gray-suede-high-top-903.webp?v=1767385698&width=823"
                  alt=""
                />
                <h3>Ursus SHTG2 - Smoke</h3>
              </div>
              <p>лв11,300.00 KGS</p>
            </div>
            
          </div>
        </div>
      </div>
    </div>
  );
}
