import React from 'react'
import styles from './ManagerDashboard.module.css';
import { BiSearchAlt } from "react-icons/bi";
import { FaListCheck } from "react-icons/fa6";
import { IoMdListBox } from "react-icons/io";
import { TbReportAnalytics } from "react-icons/tb";
import { IoIosSettings } from "react-icons/io";
import { Link } from 'react-router-dom';
import standingMan from './assets/standing_man.svg';
import lookingMan from './assets/looking_man.svg';
import sittingGirl from './assets/sitting_girl.svg';
import lookingGirl from './assets/looking_girl.svg';
import standingGirl from './assets/standing_girl.svg';
import chartMan from './assets/chart_man.svg';
import walkingGirl from './assets/walking_girl.svg';
import clsx from 'clsx';
import { useNavigate } from 'react-router-dom';



const AccountantDashboard = () => {
    const navigate = useNavigate();
    return (
        <div className={styles.container}>
            <div className={styles.subContainer}>
                <img src={standingMan} alt="" />
                <p>Welcome to sa<span className={styles.money}>Money</span></p>
                <div className={styles.navContainer}>
                    <Link>
                        <span>
                            <BiSearchAlt className={styles.icon} />
                        </span>
                        <p>Look up <br /> customer list</p>
                    </Link>
                    <Link>
                        <span>
                            <FaListCheck className={styles.icon} />
                        </span>
                        <p>Look up the <br /> economical type list</p>
                    </Link>
                    <Link>
                        <span>
                            <IoMdListBox className={styles.icon} />
                        </span>
                        <p>Look up the <br /> employee list</p>
                    </Link>
                    <Link>
                        <span>
                            <IoIosSettings className={styles.icon} />
                        </span>
                        <p>Change <br /> regulations</p>
                    </Link>



                </div>
            </div>




            <div className={styles.subContainer}>
                <div>Take control of <br /> transaction information</div>
                <div>Search, track and control customer’s <br /> savings book situation</div>
                <button onClick={() => navigate('/customer-list')}>Search</button>
                <img src={lookingMan} alt="looking man" />
                <img src={sittingGirl} alt="sitting girl" />
            </div>




            <div className={styles.subContainer}>
                <img src={lookingGirl} alt="" />
                <div className={styles.textContainer}>
                    <span className={styles.bigTitle}>Economical <br /> type list</span>
                    <span className={styles.smallTitle}>Search, track and control <br /> economical type list</span>
                    <button onClick={() => navigate('/economical-type')}>Search</button>

                </div>
            </div>


            <div className={styles.subContainer}>
                <div className={styles.textContainer}>
                    <span className={clsx(styles.bigTitle, styles.bigRestStyle)}>Manage employee lists</span>
                    <span className={clsx(styles.smallTitle)}>Perform operations on the <br /> employee lists</span>
                    <button onClick={() => navigate('/admin-employee-list')}>Explore</button>
                </div>
                <img src={standingGirl} alt="" />
            </div>


            <div className={styles.subContainer}>
            </div>


            <div className={styles.subContainer}>
                <div className={styles.textSec}>
                    <span>Change regulations</span>
                    <span className={styles.smallText}>Change the definitions in the customer deposit slip information</span>
                    <button onClick={() => navigate('/change-regulations')}>Explore</button>
                </div>
                <img src={walkingGirl} alt="" />
            </div>
        </div>
    )
}

export default AccountantDashboard