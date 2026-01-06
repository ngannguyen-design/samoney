
import styles from './SavingList.module.css'
import SearchTable from '../../../components/SearchTable/SearchTable.jsx';
import searchPicture from '../../../assets/undraw_undraw_undraw_undraw_undraw_undraw_undraw_undraw_undraw_search_engines_041x_-2-_cl95_o7o8_pigd_-1-_wbm3_t5p8_-1-_mt5l_-2-_dhxr_-2-_nmxe.svg';
import Filter from '../../../components/FilterComponent/Filter.jsx';
import React, { useEffect, useState } from 'react';
import date from 'date-and-time'



const SavingList = () => {



	const headers = ['NO.','ID' ,'Economical type','Customer','Surplus' ,'Finallization','Settlementday'];
    // const rows = [[ '22520001','Demand deposit', 'Hary','10.000.000.000',true,'12/12/2019','-' ], [ '22520002','3 months', 'Jack','70.000.000.000',true,'12/09/2019','12/12/2019' ]];
    const [rows, setRows] = useState([]);
    
    useEffect(() => {
        (async function() {
            const res = await fetch('http://localhost:4000/api/savings', {
                method: 'GET'
            });
            const json = await res.json();
            if(res.ok){
                let datas=[];
                json.forEach(element => {
                    // console.log(element);
                    const d = new Date(element.ngayrut)
                    let value = date.format(d, 'DD/MM/YYYY');
                    if(date.format(d, 'DD/MM/YYYY') == '01/01/1970')
                        value = null;
                    datas.push([
                        element.makh,
                        element.tenloaitietkiem,
                        element.hoten,
                        element.soduhienco,
                        Boolean(element.ngayrut),
                        value
                    ]);
                });
                // console.log(datas);
                setRows([...datas]);
            }
            console.log("json",json);
        })();

    }, []);

    console.log('rows', rows);
    const [filteredRows, setFilteredRows] = useState(rows);
    console.log(filteredRows);
    const handleFilterChange = (filteredData) => {setFilteredRows(filteredData)};
    console.log(filteredRows);


    return (  
        <div>
            <img className={styles.pic} src={searchPicture} alt='searchPic'></img>
            <div className={styles.text} > Savings list</div>
            <div className={styles.container}>
                <Filter rows={rows} onFilterChange={handleFilterChange} ></Filter>
                <SearchTable headers= {headers} rows={rows}></SearchTable>
            </div>
        </div>

    );
}
 
export default SavingList ;