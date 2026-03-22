
import scss from "./dashboard.module.scss";

export default function Dashboard() {
  return (
    <div className={scss.container}>
      <div className="container">
        <div className={scss.mainContainer}>
            <h1>Dashboard</h1>
        </div>
      </div>
    </div>
  );
}