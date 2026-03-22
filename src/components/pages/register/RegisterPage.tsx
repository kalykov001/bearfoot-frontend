"use client";
import { useRouter } from "next/navigation";
import scss from "./registerPage.module.scss";
import { useForm } from "react-hook-form";

interface Idata {
  email: string;
  password: string;
  name: string;
  avatar: string;
}
export default function RegisterPage() {
  const { handleSubmit, register, reset } = useForm();
  const { push } = useRouter();
  const hadnlerRegister = (data: Idata) => {
    
  };
  return (
    <div className={scss.container}>
      <div className="container">
        <div className={scss.mainContainer}>
          <img src="signUpLogo.jpg" alt="" />
          <div className={scss.registered}>
            <h3>Sign up</h3>
            <p>login or Sign up account</p>

            <div className={scss.or}>
              <span></span>
              <p>or</p>
              <span></span>
            </div>
            <div onSubmit={handleSubmit(hadnlerRegister)} className={scss.register}>
              <input {...register("name")} type="text" placeholder="Name" />
              <input {...register("email")} type="text" placeholder="Email" />
              <input
                {...register("password")}
                type="text"
                placeholder="Password"
              />
              <input {...register("avatar")} type="file" placeholder="Avatar" />
              <button className={scss.continueBtn}>Continue</button>
            </div>
          </div>
          <div className={scss.links}>
            <p>If you have an account!</p>
            <a href="/login">Log in</a>
          </div>
        </div>
      </div>
    </div>
  );
}
