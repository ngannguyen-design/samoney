
import styles from './EconomicalType.module.css'
import SearchTable from '../../../components/SearchTable/SearchTable.jsx';
import searchPicture from '../../../assets/undraw_undraw_undraw_undraw_undraw_undraw_undraw_undraw_undraw_search_engines_041x_-2-_cl95_o7o8_pigd_-1-_wbm3_t5p8_-1-_mt5l_-2-_dhxr_-2-_nmxe.svg'
import Filter from '../../../components/FilterComponent/Filter.jsx';
import React, { useState, useEffect } from 'react';
import { useAuthContext } from "../../../hooks/useAuthContext.js";





const EconomicalType = () => {



	const headers = ['NO.', 'Economical type', 'Interest rate type'];
    //const rows = [[ 'Demand deposit', '3%' ], [ '3 months', '5%' ], [ '6 months', '5.5%' ]];
    const [rows, setRows]=useState([]);

    useEffect(()=>{
        if(true){
            (async function(){
                const response=await fetch('http://localhost:4000/api/economical-type',{
                    method:'GET',
                });
                const json=await response.json();
                // console.log(json);
                if(response.ok){
                    let datas=[];
                    json.forEach(element => {
                        console.log(element);
                        datas.push([
                            element.tenloaitietkiem,
                            element.laisuathientai
                        ]);
                    });
                    // console.log(datas);
                    setRows([...datas]);
                }
            })();
        }
    },[]);
    console.log(rows);
    const [filteredRows, setFilteredRows] = useState(rows);
    console.log(filteredRows);
    const handleFilterChange = (filteredData) => {setFilteredRows(filteredData)};
    
 

    return (  
        <div>
            <img className={styles.pic} src={searchPicture} alt='searchPic'></img>
            <div className={styles.text} > Economical type list</div>
            <div className={styles.container}>
                <Filter rows={rows} onFilterChange={handleFilterChange} ></Filter>
                <SearchTable headers={headers} rows={rows}></SearchTable>
            </div>
        </div>

    );
}
 
export default EconomicalType ;