import scss from './usersCard.module.scss';
interface UsersProps {
    pEmail : string
    img: string
    h4: string
}
const UsersCard = ({pEmail , img , h4}: UsersProps) => {
    return (
        <div className={scss.usersCard}>
            <img src={img} alt="" />
            <p>{pEmail}</p>
            <h4>{h4}</h4>
        </div>
    );
};

export default UsersCard;