import NavigationCard from "../../entities/navigationCard/NavigationCard";
import scss from "./navigationPage.module.scss";
import { IoChatbubbleOutline } from "react-icons/io5";
import { MdOutlineMail } from "react-icons/md";
import { IoLocationOutline } from "react-icons/io5";
import { LiaCartArrowDownSolid } from "react-icons/lia";
import { FaTruckFast } from "react-icons/fa6";
import { GrAnnounce } from "react-icons/gr";
import { SlLocationPin } from "react-icons/sl";

export default function NavigationPage() {
  return (
    <div className={scss.container}>
      <div className="container">
        <div className={scss.mainContainer}>
          <h1>NAVIGATION</h1>
          <div className={scss.navigationList}>
            <NavigationCard Icon={IoChatbubbleOutline} title="Chat" />
            <NavigationCard Icon={MdOutlineMail} title="CONTACT US" />
            <NavigationCard Icon={SlLocationPin} title="ORDER STATUS" />
            <NavigationCard
              Icon={LiaCartArrowDownSolid}
              title="RETURN POLICY"
            />
            <NavigationCard Icon={FaTruckFast} title="SHIPPING" />
            <NavigationCard Icon={GrAnnounce} title="FEEDBACK" />
          </div>
        </div>
      </div>
    </div>
  );
}
