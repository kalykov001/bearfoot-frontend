

import scss from "./heroBlock.module.scss";
interface BlockProps {
  title: string;
  button: string;
  bgImage: string;
}
const HeroBlock = ({ title, button = "Shop Now", bgImage }: BlockProps) => {
  return (
    <div style={{ backgroundImage: `url("${bgImage}")` }} className={scss.blockHero}>
      <h1>{title}</h1>
      <button>{button}</button>
    </div>
  );
};

export default HeroBlock;