
import scss from "./loginPage.module.scss";

export default function LoginPage() {
  return (
     <div className={scss.container}>
      <div className="container">
        <div className={scss.mainContainer}>
          <img
            src="/logInLogo.png"
            alt=""
          />
          <div className={scss.login}>
            <h3>Log in</h3>
            <p>login or Sign up account</p>

            <div className={scss.or}>
              <span></span>
              <p>or</p>
              <span></span>
            </div>
            <input type="text" placeholder="Email" />
            <input type="text" placeholder="Password" />
            <button className={scss.continueBtn}>Continue</button>
          
          </div>
            <div className={scss.links}>
              <p>If you don't have an account!</p>
              <a  href="/register">Sign up</a>

            </div>
        </div>
      </div>
    </div>
  );
}