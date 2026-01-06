import React from "react";
import financePictute from '../../../assets/undraw_finance_re_gnv2.svg';
import resumePicture from '../../../assets/undraw_updated_resume_re_7r9j.svg'
import styles from './AdminDashboard.module.css'
import { useNavigate } from 'react-router-dom';

const AdminDashboard = () => {
    const navigate = useNavigate();
    return ( 
        <div>
            <img className={styles.pic1} src={financePictute} alt="financePictute"></img>
            <div className={styles.text}>Welcome to saMoney</div>
            <div className={styles.secondSec}>
                <div className={styles.textSec}>
                    <div className={styles.text2}>Manage <br/> employee lists</div>
                    <div className={styles.smallText}>Perform operations on the <br/> employee list</div>
                    <button onClick={() => navigate('/employee-list')} className={styles.button}>Explore</button>
                </div>

                <img className={styles.pic2} src={resumePicture} alt="resumePicture"></img>
            </div>
        
        </div>
     );

}
 
export default AdminDashboard;
