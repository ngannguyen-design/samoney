import React, { useEffect, useState } from 'react';
import { Typography, Button, Select, MenuItem, Dialog, DialogTitle, DialogContent, DialogActions } from '@mui/material';
import { MdArrowBackIos } from 'react-icons/md';
import styles from './Properties.module.css';
import Interest from '../ChangeInterest/ChangeInterest';
import setHolder from '../holder';

const Properties = ({ onClose2, onBackButtonClick2 }) => {
    const [value, setValue] = useState('');
    const [selectedOption, setSelectedOption] = useState(null);
    const [isOpen, setIsOpen] = useState(false);
    const [isInterestOpen, setIsInterestOpen] = useState(false);
    const [isPropertiesOpen, setIsPropertiesOpen] = useState(true); 
    const [isChangeInterestOpen, setIsChangeInterestOpen] = useState(false); // Thêm state mới để kiểm soát việc hiển thị ChangeInterest
    const [temps, setTemps] = useState([]);

    useEffect(() => {
        (async function() {
            const res = await fetch('http://localhost:4000/api/economical-type', {
                method: 'GET',
            });
            const json = await res.json();
            console.log(json);
            setTemps(json);
        })();
    }, []);
    console.log(value); 

    const handleChange = (event) => { 
        setValue(event.target.value);
        setSelectedOption(event.target.value);
        setIsOpen(false); 
    };
    
    const handleNextButtonClick = () => {
        console.log("Selected Option:", selectedOption);
        // localStorage.setItem('prop', )
        localStorage.setItem('prop', selectedOption);
        setIsChangeInterestOpen(true); 
    };

    const handleOpenInterest = () => {
        setIsInterestOpen(true);
        setIsPropertiesOpen(false);
    };

    const handleCloseInterest = () => {
        setIsInterestOpen(false);
    };

    const handleBackButtonClick = () => {
        setIsPropertiesOpen(false)
        onBackButtonClick2(); 
    };

    console.log("Rendering ChangeInterest...");
    return (
        <>
            <Dialog open={isPropertiesOpen} onClose={onClose2} fullWidth maxWidth="md" PaperProps={{ style: { borderRadius: 30, width: 608, height: 370 } }}>
                <DialogTitle>
                    <Typography className={styles.choosetype}>
                        Choose type of period
                    </Typography>
                </DialogTitle>

                <DialogContent>
                    <Select className ={styles.rectangle62} value={value} onChange={handleChange} open={isOpen} onClose={() => setIsOpen(false)} onOpen={() => setIsOpen(true)}>
                        
                        {temps.map(temp => (
                            <MenuItem value={temp.tenloaitietkiem}>{temp.tenloaitietkiem}</MenuItem>
                        ))}
                    </Select>
                </DialogContent>

                <DialogActions>
                    <Button className={styles.next} onClick={handleNextButtonClick} disabled={!selectedOption}>
                        Next
                    </Button>
                    <Button className={styles.back} onClick={handleBackButtonClick}>
                        Back
                    </Button>
                    <Button className={styles.vector}>
                        <MdArrowBackIos size={34} />
                    </Button>
                </DialogActions>
            </Dialog>
            {isChangeInterestOpen && <Interest onClose3={() => setIsChangeInterestOpen(false)} onBackButtonClick3={() => setIsChangeInterestOpen(false)} />}
        </>
    );
};

export default Properties;
