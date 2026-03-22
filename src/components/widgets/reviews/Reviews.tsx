import ReviewsCard from "../../entities/reviewsCard/ReviewsCard";
import scss from "./reviews.module.scss";

export default function Reviews() {
  return (
    <div className={scss.container}>
      <div className="container">
        <div className={scss.mainContainer}>
          <h1>PROFESSIONAL TESTIMONIALS</h1>
          <div className={scss.reviewsList}>
            <ReviewsCard />
            <ReviewsCard />
            <ReviewsCard />
          </div>
          <button>VIEW MORE</button>
        </div>
      </div>
    </div>
  );
}
