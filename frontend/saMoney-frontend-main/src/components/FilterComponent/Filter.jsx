import React, { useState } from 'react';
import TextField from '@mui/material/TextField';
import Autocomplete, { createFilterOptions } from '@mui/material/Autocomplete';
import styles from './Filter.module.css';
import SearchIcon from '@mui/icons-material/Search';

const filterOptions = createFilterOptions({
  matchFrom: 'start',
  stringify: (option) => option[0]
});

const Filter = ({ rows, onFilterChange  }) => {

  const [filteredRows,setFilteredRows]=useState(rows);

  const handleFilterChange = (event, value) => {
    const filteredData = rows.filter(row => {
      return row[0].toLowerCase().includes(value.toLowerCase());
      console.log("Filtered data:", filteredData);
    });
    setFilteredRows(filteredData);
    console.log("Filtered data:", filteredData);
    onFilterChange(filteredData);
  };

  return (
    <Autocomplete
      className={styles.filtext}
      id="filter"
      options={rows}
      getOptionLabel={(option) => option[0]}
      filterOptions={filterOptions}
      onInputChange={handleFilterChange}
      renderInput={(params) => 
      <TextField  
      sx={{ "& .MuiOutlinedInput-root": {"& > fieldset": { borderRadius: 35 }} }}{...params} label={
        <React.Fragment>
        <SearchIcon /> Tìm kiếm... 
        </React.Fragment>
      }/>}
    />)
  
}

export default Filter;
