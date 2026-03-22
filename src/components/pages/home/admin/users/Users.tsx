import UsersCard from "../../../../entities/usersCard/UsersCard";
import scss from "./users.module.scss";

export default function Users() {
  return (
    <div className={scss.container}>
      <div className="container">
        <div className={scss.mainContainer}>
          <div className={scss.usersTitle}>
            <h4>Avatar</h4>
            <h4>Email</h4>
            <h4>Role</h4>
          </div>
          <div className={scss.usersList}>
            <UsersCard
              h4="ADMIN"
              pEmail="takuto@gmail.com"
              img="https://sport5.by/upload/iblock/697/n0ighkxe66ugqjm23hw990qec4q5hiog.jpg"
            />
            <UsersCard
              h4="ADMIN"
              pEmail="takuto@gmail.com"
              img="https://sport5.by/upload/iblock/697/n0ighkxe66ugqjm23hw990qec4q5hiog.jpg"
            />
            <UsersCard
              h4="ADMIN"
              pEmail="takuto@gmail.com"
              img="https://sport5.by/upload/iblock/697/n0ighkxe66ugqjm23hw990qec4q5hiog.jpg"
            />
            <UsersCard
              h4="ADMIN"
              pEmail="takuto@gmail.com"
              img="https://sport5.by/upload/iblock/697/n0ighkxe66ugqjm23hw990qec4q5hiog.jpg"
            />
            <UsersCard
              h4="ADMIN"
              pEmail="takuto@gmail.com"
              img="https://sport5.by/upload/iblock/697/n0ighkxe66ugqjm23hw990qec4q5hiog.jpg"
            />
            <UsersCard
              h4="ADMIN"
              pEmail="takuto@gmail.com"
              img="https://sport5.by/upload/iblock/697/n0ighkxe66ugqjm23hw990qec4q5hiog.jpg"
            />
            <UsersCard
              h4="ADMIN"
              pEmail="takuto@gmail.com"
              img="https://sport5.by/upload/iblock/697/n0ighkxe66ugqjm23hw990qec4q5hiog.jpg"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
