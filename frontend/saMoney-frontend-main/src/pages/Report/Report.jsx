import React, { useState, useEffect, useRef } from 'react';
import { Box, Select, MenuItem, Button } from '@mui/material';
import { MdArrowBackIos } from 'react-icons/md';
import styles from './Report.module.css';
import hinh from '../../assets/undraw_growth_analytics_re_pyxf.svg';
import SearchTable from '../../components/SearchTable/SearchTable';
import Chart from 'chart.js/auto';

const Report = ({ onBackButtonClick }) => {
    const [value, setValue] = useState('All');
    const [filteredData, setFilteredData] = useState([]);
    const [data, setData] = useState([]);
    const [startMonth, setStartMonth] = useState('');
    const [endMonth, setEndMonth] = useState('');
    const chartRef = useRef(null); 

    const handleChange = (event) => {
        const selectedValue = event.target.value;
        setValue(selectedValue);
        
        if (selectedValue === 'All') {
            setFilteredData(data);
        } else {
            const newData = data.filter(item => item.type === selectedValue);
            setFilteredData(newData);
        }
    };

    const handleStartMonthChange = (event) => {
        setStartMonth(event.target.value);
    };

    const handleEndMonthChange = (event) => {
        setEndMonth(event.target.value);
    };

    useEffect(() => {
        setData([
            { id: '1', type: '3 months', customer: 'John', surplus: '1000', finalization: true , date: '2024-05-01' },
            { id: '2', type: '6 months', customer: 'Jane', surplus: '1500', finalization: false, date: '2024-05-02' },
            { id: '3', type: 'Demand deposit', customer: 'David', surplus: '800', finalization: true, date: '2024-05-03' }
        ]);
    }, []);

    useEffect(() => {
        setFilteredData(data);
    }, [data]);

    useEffect(() => {
        if (chartRef.current) {
            chartRef.current.destroy(); 
        }

        const canvas = document.getElementById('myChart');
        const ctx = canvas.getContext('2d');

        const myChart = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: Array.from({ length: endMonth - startMonth + 1 }, (_, i) => `${startMonth + i}/2023`),//dodai cua cai bieudo
                datasets: [
                    {
                        label: 'Revenue',
                        data: [57, 89, 23, 45],
                        backgroundColor: "#3B4E51",
                        borderColor: "#6b856d",
                        borderWidth: 2, 
                    },
                    {
                        label: 'Cost',
                        data: [23, 45, 6, 12],
                        backgroundColor: "#6b856d",
                        borderColor: "#3B4E51",
                        borderWidth: 2, 
                    },
                ],
            },
            options: {
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: {
                            callback: function(value, index, values) {
                                return value + ' million VND';
                            }
                        }
                    }
                },
                plugins: {
                   
                }
            }
        });

        chartRef.current = myChart; 

        return () => {
            if (chartRef.current) {
                chartRef.current.destroy(); 
            }
        };
    }, [startMonth, endMonth]); 

    useEffect(() => {
        setStartMonth(1); //giatrithangbatdau
        setEndMonth(4); //giatrithangketthuc4
    }, []);


    const generateMonthOptions = () => {
        const months = ['January', 'February', 'March', 'April',/*nay them tahng do de chon*/];
        return months.map((month, index) => (
            <MenuItem key={index + 1} value={index + 1}>{month}</MenuItem>
        ));
    };

    return (
        <Box className={styles.container}>
            <Box className={styles.picture}>
                <img src={hinh} alt="hinh" className={styles.blurImage} />
            </Box>
            <Button className={styles.vector4} onClick={onBackButtonClick}>
                <MdArrowBackIos size={34} />
            </Button>
            <div className={styles.prepare}>
                Prepare monthly reports
            </div>
            <Box className={styles.line13}></Box>
            <div className={styles.daily}>
                Daily activity report
            </div>
            <div className={styles.text1}>
                Specific reports on the status of various types of savings
            </div>
            <Select
                className={styles.selectbox}
                value={value}
                onChange={handleChange}
            >
                <MenuItem className={styles.menuItem} value="All">Select economical type</MenuItem>
                <MenuItem className={styles.menuItem} value="3 months">3 months</MenuItem>
                <MenuItem className={styles.menuItem} value="6 months">6 months</MenuItem>
                <MenuItem className={styles.menuItem} value="Demand deposit">Demand deposit</MenuItem>
            </Select>
            <Button className={styles.print1}>
                Print
            </Button>
            <Button className={styles.export1}>
                Export
            </Button>
            <SearchTable
                headers={['NO.','ID', 'Economical type', 'Customer', 'Surplus', 'Finalization', 'Settlement date']}
                rows={filteredData}/>

              <div className={styles.namechart}>
              Revenue & Cost Chart
                </div>
             <Box>
             <span className ={styles.selectBoxText}>From</span>
                <Select
                    className={styles.selectys}
                    value={startMonth}
                    onChange={handleStartMonthChange}
                >
                    <MenuItem disabled value="">
            From Month...
        </MenuItem>
                    {generateMonthOptions()}
                </Select>
                <span className ={styles.selectBoxText}>To</span>
                <Select
                    className={styles.selectye}
                    value={endMonth}
                    onChange={handleEndMonthChange}
                >
                <MenuItem disabled value="">
            To Month...
        </MenuItem>
                    {generateMonthOptions()}
                </Select> 
            </Box>
            <div className={styles.bieudo}>
                <canvas id="myChart"></canvas>
            </div>
        </Box>
    );
};
export default Report;
