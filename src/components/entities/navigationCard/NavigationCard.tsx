import { IconType } from 'react-icons';
import scss from './navigationCard.module.scss';

interface NavigationProps {
    Icon: IconType; 
    title: string;
}

const NavigationCard = ({ Icon, title }: NavigationProps) => {
    return (
        <div className={scss.navigationCard}>
            <span><Icon /></span> 
            <h3>{title}</h3>
        </div>
    );
};

export default NavigationCard;