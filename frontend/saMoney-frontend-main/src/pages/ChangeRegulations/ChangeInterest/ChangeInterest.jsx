import React, { useState } from 'react';
import { Typography, Button, TextField, Dialog, DialogTitle, DialogContent, DialogActions } from '@mui/material';
import { MdArrowBackIos } from 'react-icons/md';
import styles from './ChangeInterest.module.css';
import holder from '../holder';

const ChangeInterest = ({ onClose3, onBackButtonClick3 }) => { 

    const [amount, setAmount] = useState('');
    const [isInterestOpen, SetIsInterestOpen] = useState(true); 
    const handleAmountChange = (event) => {
        const value = event.target.value;
        setAmount(value);
        validateAmount(value);
    };

    const handleBackButtonClick = () => {
        onClose3();
    };

    const validateAmount = (value) => {
        // Hàm validateAmount
    };
    const createHandler=async e=>{
        const prop = localStorage.getItem('prop');
        await fetch('http://localhost:4000/api/change-regulations',{
            headers: {
                'Content-Type': 'application/json'
            }, 
            method:'PATCH',
            body:JSON.stringify({amount, prop})
        });

        console.log({amount, prop});  
    }
    console.log(amount);
    return (
        <Dialog open={isInterestOpen} onClose={onClose3}fullWidth maxWidth="md" PaperProps={{ style: { borderRadius: 30, width: 608, height: 370 } }}>
            <DialogTitle>
                <Typography className={styles.interestRates}>
                    Interest rates for type of period
                </Typography>
            </DialogTitle>

            <DialogContent>
                <TextField
                    value={amount}
                    onChange={handleAmountChange}
                    className={`${styles.rectangle62} ${styles.customTextField}`}/>
            </DialogContent>

            <DialogActions>
                <Button className={styles.save} onClick={createHandler} >
                    Save
                </Button>
                <Button className={styles.back} onClick={handleBackButtonClick}>
                    Back
                </Button>
                <Button className={styles.vector}>
                    <MdArrowBackIos size={34} />
                </Button>
            </DialogActions>
        </Dialog>
    );
};

export default ChangeInterest;
