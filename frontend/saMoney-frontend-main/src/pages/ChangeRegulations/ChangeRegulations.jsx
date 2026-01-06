import React, { useState } from 'react';
import { Typography, Button } from '@mui/material';
import { MdArrowForwardIos, MdArrowBackIos } from 'react-icons/md';
import ScreenPeriod from './Typeperiod/ScreenPeriod';
import styles from './ChangeRegulations.module.css';
import editable from '../..//assets/undraw_editable_re_4l94.svg';
import Minium from './Minium/Minium';
import Properties from './Properties/Properties'

const ChangeRegulations = () => {
    const [isScreenPeriodOpen, setIsScreenPeriodOpen] = useState(false);

    const handleOpenScreenPeriod = () => {
        setIsScreenPeriodOpen(true);
    };

    const handleCloseScreenPeriod = () => {
        setIsScreenPeriodOpen(false);
    };
    const handleBackButtonClick = () => {
        setIsScreenPeriodOpen(false);
    };
    const [isMiniumOpen, setIsMiniumOpen] = useState(false);

    const handleOpenMinium = () => {
        setIsMiniumOpen(true);
    };

    const handleCloseMinium = () => {
        setIsMiniumOpen(false);
    };
    const handleBackButtonClick1 = () => {
        setIsMiniumOpen(false);
    };

    const [isPropertiesOpen, setIsPropertiesOpen] = useState(false);

    const handleOpenProperties = () => {
        setIsPropertiesOpen(true);
    };

    const handleCloseProperties = () => {
        setIsPropertiesOpen(false);
    };
    const handleBackButtonClick2 = () => {
        setIsPropertiesOpen(false);
    };


    return (
     
    
      
        <div className = {styles.container}>
<img src={editable} alt="Editable" className={styles.rectangle457}></img>
            <Typography className={styles.changeRegulations}>
                Change regulations
            </Typography>
                <div className={styles.changeAmountcontainer}>
                    <Button className={styles.changeAmount} onClick={handleOpenScreenPeriod}>
                        Create a new type of period
                    </Button>
                    {isScreenPeriodOpen && (
                        <div className={styles.modalOverlay}>
                            <ScreenPeriod onClose={handleCloseScreenPeriod} onBackButtonClick={handleBackButtonClick} />
                        </div>
                    )}
                </div>

                <div className={styles.periodscontainer}>
                    <Button className={styles.periodstext} onClick={handleOpenProperties}>
                        Change period properties
                    </Button>
                    {isPropertiesOpen && (
                         <div className={styles.modalOverlay}>
                            <Properties onClose={handleCloseProperties} onBackButtonClick2={handleBackButtonClick2} />
                            </div>
                     )}
                </div>

                <div className={styles.mindepositcontainer}>
                    <Button className={styles.mindeposittext} onClick={handleOpenMinium}>
                        Change the minimum deposit amount
                        </Button>
                        {isMiniumOpen && (
                        <div className={styles.modalOverlay}>
                            <Minium onClose={handleCloseMinium} onBackButtonClick1={handleBackButtonClick1} />
                        </div>
                     )}
                </div>
                <Button className={styles.vector1}>
                    <MdArrowForwardIos size={34} />
                
                </Button>
                <Button className={styles.vector2}>
                    <MdArrowForwardIos size={34} />
                </Button>
                <Button className={styles.vector3}>
                    <MdArrowForwardIos size={34} />
                </Button>
                <Button className={styles.vector4}>
                    <MdArrowBackIos size={34} />
                </Button>
            </div>
    );
};

export default ChangeRegulations;