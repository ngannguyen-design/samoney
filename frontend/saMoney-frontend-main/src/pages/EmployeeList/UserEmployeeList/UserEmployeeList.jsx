import styles from './UserEmployeeList.module.css';
import SearchTable from '../../../components/SearchTable/SearchTable.jsx';
import searchPicture from '../../../assets/undraw_undraw_undraw_undraw_undraw_undraw_undraw_undraw_undraw_search_engines_041x_-2-_cl95_o7o8_pigd_-1-_wbm3_t5p8_-1-_mt5l_-2-_dhxr_-2-_nmxe.svg'
import Filter from '../../../components/FilterComponent/Filter.jsx';

import React, { useState } from 'react';


const UserEmployeeList = () => {
	const headers = ['NO.', 'ID', 'Name', 'Email', 'Phone Number', 'Position'];
	const rows = [['22520001', 'Katty', 'aaa@bbb.ccc', '+8458846666',  'employee']];
	const [filteredRows, setFilteredRows] = useState(rows);
    const handleFilterChange = (filteredData) => {setFilteredRows(filteredData)};
    
    // if(ab == true) //falsy truthy
    //     gido
    // (ab && gido)

    return (  
        <div>
            <img className={styles.pic} src={searchPicture} alt='searchPic'></img>
            <div className={styles.text} > Employee list</div>
            <div className={styles.container}>
                <Filter rows={rows} onFilterChange={handleFilterChange} ></Filter>
                <SearchTable headers= {headers} rows={filteredRows}></SearchTable>
            </div>
        </div>

    );
}
	


export default UserEmployeeList;




