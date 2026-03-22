import HeroBlock from "../../entities/heroBlock/HeroBlock";
import scss from "./hero.module.scss";

export default function Hero() {
  return (
    <div className={scss.container}>
      <div className={scss.mainContainer}>
        <div className={scss.card}>
          <HeroBlock
            bgImage="https://bearfoot.store/cdn/shop/files/black-suede-mid-top-sneaker-laces-rubber-sole.webp?v=1763737670"
            button="SHOP SHOES"
            title="TRAIN HARD"
          />
        </div>
        <div className={scss.card}>
          <HeroBlock
            bgImage="https://bearfoot.store/cdn/shop/files/black-suede-mid-top-sneaker-laces-rubber-sole.webp?v=1763737670"
            button="WORK HARD"
            title="SHOP HARD"
          />
        </div>
      </div>
    </div>
  );
}
