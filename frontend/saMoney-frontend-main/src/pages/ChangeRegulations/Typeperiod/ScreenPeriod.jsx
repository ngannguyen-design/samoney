import React, { useState } from 'react';
import { Box, Typography, Button, TextField, Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle } from '@mui/material';
import { MdArrowBackIos } from 'react-icons/md';
import styles from './ScreenPeriod.module.css';

const ScreenPeriod = ({ onClose, onBackButtonClick }) => {
    const [name, setName] = useState('');
    const [amount, setAmount] = useState('');

    const handleChange = (event) => {
        setName(event.target.value);
    };

    const handleAmountChange = (event) => {
        setAmount(event.target.value);
    };
    const arr={name,amount};
    console.log(arr);
    const createHandler=async e=>{
        console.log(name,amount);
        console.log(JSON.stringify({...arr}));
        await fetch('http://localhost:4000/api/change-regulations', {
            headers: {
                'Content-Type': 'application/json'
            }, 
            method:'POST',
            body: JSON.stringify(arr)
        });
    }


    // const saveHandler=(e)=>{
    //     createHandler(e),
    //     onClose
    // }
    return (
        <Dialog open={true} onClose={onClose} fullWidth maxWidth="md" PaperProps={{ style: { borderRadius: 30,  width: 708,
            height: 570 } }}>
            <DialogContent>
                <DialogTitle>
                    <Button className={styles.back} onClick={onBackButtonClick}>
                      
                        Back
                    </Button>
                    <div className={styles.vector}>  <MdArrowBackIos size={24} /></div>
                </DialogTitle>
                <Typography className={styles.createNewPeriod}>
                    Create a new period
                </Typography>
                <Typography className={styles.periodName}>
                    Period name:
                </Typography>
                <Box>
                    <TextField
                        value={name}
                        onChange={handleChange}
                        className={`${styles.rectangle62} ${styles.customTextField}`}/>
                </Box>
                <Typography className={styles.interestRateType}>
                    Interest rate type:
                </Typography>
                <Box>
                    <TextField
                        value={amount}
                        onChange={handleAmountChange}
                        className={`${styles.rectangle63} ${styles.customTextField}`}
                         />
                </Box>
            </DialogContent>
            <DialogActions>
                <Button 
                className={styles.saveBox} 
                onClick={createHandler}>
                    Save
                </Button>
            </DialogActions>
        </Dialog>
    );
}

export default ScreenPeriod;
