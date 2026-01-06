import React, { useState } from 'react';
import { Box, Typography, Button, TextField } from '@mui/material';
import { MdArrowBackIos } from 'react-icons/md';
import styles from './Minium.module.css';

const Minium = ({  onClose1, onBackButtonClick1 }) => { 
 const [amount, setAmount] = useState('');
 const value=useState('');
 const handleAmountChange = (event) => {
 const value = event.target.value;
 setAmount(value);
 validateAmount(value);
};
const name='sotienguitoithieu';
console.log(value);
const validateAmount = (value) => {
 
};
const arr={name,amount};

const createHandler=async e=>{
    console.log(JSON.stringify(arr));

    await fetch('http://localhost:4000/api/change-minimum-deposit',{
        headers: {
            'Content-Type': 'application/json'
        }, 
        method:'PATCH',
        body:JSON.stringify(arr)
    })
}
 return (
     
             <Box className={styles.container}>
                 <Typography className={styles.minimumdeposit}>
                     The minimum deposit amount 
                 </Typography>
                 <Button className={styles.save} onClick={createHandler}>
                      Save
                 </Button>
                 <Button className={styles.back} onClick={onBackButtonClick1}>
                     Back
                 </Button>
                 <Button className={styles.vector}>
                     <MdArrowBackIos size={34} />
                 </Button>
                 
                 <Box className={styles.rectangle62}>
                     <TextField
                       value={amount}
                       onChange={handleAmountChange}
                       className={styles.customTextField}
                       inputProps={{ style: { border: 'none' } }} />
                 </Box>
             </Box>
 
 );
}

export default Minium;