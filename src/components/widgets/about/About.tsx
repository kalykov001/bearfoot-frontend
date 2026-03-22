import scss from "./about.module.scss";

export default function About() {
  return (
    <div className={scss.container}>
      <div className="container">
        <div className={scss.mainContainer}>
          <div className={scss.aboutTitle}>
            <h1>FOOTWEAR FOR HUMANS</h1>
            <p>
              With a wide toe box, zero-drop sole, and minimal cushioning, our
              shoes support your body's natural movement. Traditional shoes, by
              comparison, seem to be designed for a different species
              entirely—with narrow toe boxes that obstruct your movement and
              alignment, raised heels that disrupt posture and cause joint pain,
              and excessive cushioning that limits muscle engagement and sensory
              feedback. Bearfoot restores natural function by letting your feet
              move, flex, and feel like they were designed to.
            </p>
            <button>Learn More</button>
          </div>
          <img src="https://bearfoot.store/cdn/shop/files/black-white-x-ray-shoe-visible-bones.webp?v=1763737702" alt="" />
        </div>
      </div>
    </div>
  );
}
