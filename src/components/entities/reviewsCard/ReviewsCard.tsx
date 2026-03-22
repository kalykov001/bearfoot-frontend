import scss from "./reviewsCard.module.scss";

const ReviewsCard = () => {
  return (
    <div className={scss.reviewsCard}>
      <span>★★★★★</span>
      <p>
        "I've worn barefoot shoes for 12+ years, and added Bearfoot to my lineup
        about two years ago. These things are rugged as hell. I wear 'em for
        lifting, welding, yard work, hiking — whatever gets dirty. Zero drop,
        wide toe box, killer ground feel. But what I love most? No flashy crap.
        Just tough canvas that's made to work. Since switching to minimalist
      </p>
      <img src="https://uww.org/static-assets/waf-images/b3/3c/41/1-1/00d3a7e8-0a67-46fd-b5fe-968bc7d40b5f-65kg-FS---Otoguro-Takuto--JPN--76.jpg?v=1.04" alt="" />
      <div className={scss.user}>

      <h3>Takuto Otoguro</h3>
      <p>Wrestler</p>
      </div>
    </div>
  );
};

export default ReviewsCard;
