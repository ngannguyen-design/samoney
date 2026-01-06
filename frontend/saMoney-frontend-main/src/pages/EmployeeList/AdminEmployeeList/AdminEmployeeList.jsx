import { Checkbox,Button, Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle, IconButton, Paper, Stack, TableCell, TableContainer, Table, TableBody, TableRow, TableHead, TextField, MenuItem } from "@mui/material";
import React, { useState, useEffect } from 'react';
import ArrowBackIosIcon from '@mui/icons-material/ArrowBackIos';
import { Email } from '@mui/icons-material';
import Filter from '../../../components/FilterComponent/Filter.jsx';
import styles from './AdminEmployeeList.module.css';
import searchPicture from '../../../assets/undraw_undraw_undraw_undraw_undraw_undraw_undraw_undraw_undraw_search_engines_041x_-2-_cl95_o7o8_pigd_-1-_wbm3_t5p8_-1-_mt5l_-2-_dhxr_-2-_nmxe.svg';
import { useAuthContext } from "../../../hooks/useAuthContext.js";

const AdminEmployeeList = () => {
    
    
    
    const [rows, setRows] = useState([]);

    const { user } = useAuthContext();
    useEffect(() => {
        if(true) {
            (async function () {
                const response = await fetch('http://localhost:4000/api/employee-list', {
                    method: 'GET',
                    
                });
                const json = await response.json();
  
                
                if(response.ok) {
                    let datas = [];
                    json.forEach(elem => {
                         console.log(elem);
                        datas.push([
                            elem.manhanvien,
                            elem.hotennv,
                            elem.email,
                            elem.sdt,
                            elem.phanquyen
                        ]);
                    });
                    console.log(datas)
                    setRows([...datas]);
                }
                
            })();
        }
    }, []);
    
    // State variables
    console.log(rows);
    const [filteredRows, setFilteredRows] = useState(rows);
    const [openAddDialog, setOpenAddDialog] = useState(false);
    const [openEditDialog, setOpenEditDialog] = useState(false);
    const [openDeleteDialog, setOpenDeleteDialog] = useState(false);
    const [isEdit, setIsEdit] = useState(false);
    const [newRow, setNewRow] = useState({id: '',name: '',email: '',phone: '',position: ''});
    // const [selectedRow, setSelectedRow] = useState(null);
    const [selectedRows, setSelectedRows] = useState(new Set());


    
    // Handlers
    const handleFilterChange = (filteredData) => setFilteredRows(filteredData);
    const handleOpenAddDialog = () => {
        setOpenAddDialog(true);
        setNewRow({ id: '', name: '', email: '', phone: '', position: '' });
        setIsEdit(false)
    };
    const handleCloseAddDialog = () => setOpenAddDialog(false);

    const handleOpenEditDialog = () => {
        if (selectedRows.size > 0) {
            const rowIndexToEdit = Array.from(selectedRows).pop();
            const rowToEdit = rows[rowIndexToEdit];
            setNewRow({
                id: rowToEdit[0],
                name: rowToEdit[1],
                email: rowToEdit[2],
                phone: rowToEdit[3],
                position: rowToEdit[4]
            });
            setOpenEditDialog(true);
            setIsEdit(true);
        }
    };
   
    const handleSave = async () => {
        let updatedRows = [...rows];
        let rowIndexToUpdate = null;
    
        if (selectedRows.size > 0 && isEdit) {
       
            rowIndexToUpdate = Array.from(selectedRows).pop();
     
            updatedRows[rowIndexToUpdate] = Object.values(newRow);
        } else if (!isEdit) {
            updatedRows = [...rows, Object.values(newRow)];
        }
    
        setRows(updatedRows);
        setFilteredRows(updatedRows);
        setNewRow({ id: '', name: '', email: '', phone: '', position: '' });
        setIsEdit(false);
        setOpenEditDialog(false);
        setOpenAddDialog(false);
        setSelectedRows(new Set());
        // setFilteredRows(rows)
        // setTableDatas(prevTableDatas => [...prevTableDatas, Object.values(newRow)]);

        
    
        if(isEdit) {
            // update 
            console.log("save: ", JSON.stringify(updatedRows[rowIndexToUpdate]));
            await fetch('http://localhost:4000/api/admin-employee-list', {
                method: 'PATCH',
                body: JSON.stringify(updatedRows[rowIndexToUpdate])
            });
        } else {
            // add
            console.log("add: ", JSON.stringify(rows[rows.length - 1]));
            await fetch('http://localhost:4000/api/admin-employee-list', {
                method: 'POST',
                body: JSON.stringify(updatedRows[rowIndexToUpdate])
            });

        }
        // if(updatedRows)
    };



    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setNewRow(prevState => ({
            ...prevState,
            [name]: value
        }));
    };

    const handleCloseEditDialog = () => setOpenEditDialog(false);
    const handleOpenDeleteDialog = () => setOpenDeleteDialog(true);
    const handleCloseDeleteDialog = () => setOpenDeleteDialog(false);

    const handleDelete = async () => {
        const updatedRows = [...rows];
        [...selectedRows].forEach(rowIndex => { updatedRows.splice(rowIndex, 1);});
        // console.log(selectedRows);
        const deleteRows = (rows.filter(row => !updatedRows.includes(row)));
        const deleteIds = deleteRows.map(elem => elem[0]);
        await fetch('http://localhost:4000/api/admin-employee-list', {
            method: 'DELETE',
            body: JSON.stringify(deleteIds)
        });
        console.log(deleteIds);
        setRows(updatedRows);
        // console.log(updatedRows);
        setSelectedRows(new Set());
        handleCloseDeleteDialog();
    };
    const handleRowClick = (rowIndex) => {
        if (selectedRows.has(rowIndex)) {
            setSelectedRows(prevSelectedRows => {
                const updatedSelectedRows = new Set(prevSelectedRows);
                updatedSelectedRows.delete(rowIndex);
                return updatedSelectedRows;
            });
        } else {
            setSelectedRows(prevSelectedRows => new Set(prevSelectedRows.add(rowIndex)));
        }
    };
    const handleDoubleClick = (rowIndex) => {
        setSelectedRows(prevSelectedRows => {
            const updatedSelectedRows = new Set(prevSelectedRows);
            updatedSelectedRows.delete(rowIndex);
            return updatedSelectedRows;
        });
    };
    // const handleRowSelect = (rowIndex) => {
    //     setSelectedRow(rowIndex);
    //     const updatedSelectedRows = new Set(selectedRows);
    //     if (updatedSelectedRows.has(rowIndex)) {
    //         updatedSelectedRows.delete(rowIndex);
    //     } else {
    //         updatedSelectedRows.add(rowIndex);
    //     }
    //     setSelectedRows(updatedSelectedRows);
    // };

    // Effects
    useEffect(() => {
        if (Array.isArray(rows) && rows.every(row => Array.isArray(row))) {
            setFilteredRows(rows);
        }
    }, [rows]);

    // Components
    const headers = ['NO.', 'ID', 'Name', 'Email', 'Phone Number', 'Position'];
    const BoldTableCell = ({ children, align }) => (
        <TableCell align={align} sx={{ fontSize: '18px', fontWeight: 'bold' }}>
            {children}
        </TableCell>
    );

    // Render
    return (
        <div>
            <img className={styles.pic} src={searchPicture} alt='searchPic' />
            <div className={styles.text}>Employee list</div>
            <div className={styles.container}>
                <div className={styles.filtext}>
                    <Filter rows={rows} onFilterChange={handleFilterChange} />
                    {user && user.phanquyen === 'admin' &&
                        <Stack direction="row" spacing={2}>
                            {/* <Button onClick={handleOpenAddDialog} className={styles.addbtn} variant="contained">Add</Button> */}
                            
                                <>
                                    <Button onClick={handleOpenDeleteDialog} className={styles.dltbtn} variant="contained">Delete</Button>
                                    <Button onClick={handleOpenEditDialog} className={styles.editbtn} variant="contained">Edit</Button>
                                </>
                        
                        </Stack>
                    }           
                </div>
                <TableContainer component={Paper} className={styles.boxbc}>
                    <Table>
                        <TableHead>
                            <TableRow>
                                {headers.map(header => (
                                    <BoldTableCell align="center" key={header}>
                                        {header}
                                    </BoldTableCell>
                                ))}
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {filteredRows.map((row, rowIndex) => (
                                <TableRow
                                    key={rowIndex}
                                    onClick={() => handleRowClick(rowIndex)}
                                    onDoubleClick={() => handleDoubleClick(rowIndex)}
                                    className={selectedRows.has(rowIndex) ? styles.selectedRow : ''}
                                    hover
                                >
                                    <TableCell align='center'>{rowIndex + 1}</TableCell>
                                    {row.map((data, cellIndex) => (
                                        <TableCell sx={{ fontSize: '18px' }} key={cellIndex} align="center">
                                            {(typeof data === 'boolean') ? <Checkbox sx={{ width: '32px', height: '32px' }} disabled checked={data} /> : data}
                                        </TableCell>
                                    ))}
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            </div>
            {/* Add Dialog */}
            
            {/* <Dialog open={openAddDialog} onClose={handleCloseAddDialog} fullWidth maxWidth="sm" PaperProps={{ style: { borderRadius: 35, height: 650 } }}>
                <DialogTitle>
                    <IconButton onClick={handleCloseAddDialog} style={{ float: 'left' }}>
                        <ArrowBackIosIcon color="primary" style={{ fill: '#5B786F' }}></ArrowBackIosIcon>
                        Back
                    </IconButton>
                </DialogTitle>
                <DialogContent>
                    <DialogContentText className={styles.addtitle}>Add employee </DialogContentText>                                 
                    <Stack spacing={2} sx={{ width: '500px', textAlign: 'center', margin: 'auto' }}>
                        <TextField sx={{ "& .MuiOutlinedInput-root": { "& > fieldset": { borderRadius: 35 } } }} variant="outlined" label="Name" value={newRow.name} onChange={handleInputChange} name="name" />
                        <TextField sx={{ "& .MuiOutlinedInput-root": { "& > fieldset": { borderRadius: 35 } } }} variant="outlined" label="Email" type="email" value={newRow.email} onChange={handleInputChange} name="email" />
                        <TextField sx={{ "& .MuiOutlinedInput-root": { "& > fieldset": { borderRadius: 35 } } }} variant="outlined" label="Phone" value={newRow.phone} onChange={handleInputChange} name="phone" />
                        <TextField sx={{ "& .MuiOutlinedInput-root": { "& > fieldset": { borderRadius: 35 } } }} variant="outlined" label="Position" select value={newRow.position} onChange={handleInputChange}name="position">
                            <MenuItem value="employee">Employee</MenuItem>
                            <MenuItem value="manager">Manager</MenuItem>
                            <MenuItem value="accountant">Accountant</MenuItem>
                        </TextField>
                    </Stack>
                        </DialogContent>
                             <DialogActions>
                                 <Button type="submit" style={{ background: '#5B786F', borderRadius: 30, width: 110, marginRight: 50 }} onClick={handleSave} variant="contained">{isEdit ? 'Save' : 'Add'}</Button>
                             </DialogActions>
            </Dialog> */}



            {/* Delete Dialog */}
            <Dialog open={openDeleteDialog} onClose={handleCloseDeleteDialog} fullWidth maxWidth="md" PaperProps={{ style: { borderRadius: 50, height: 300 } }}>
                <DialogTitle>
                        <IconButton onClick={handleCloseDeleteDialog} style={{ float: 'left' }}>
                        <ArrowBackIosIcon color="primary" style={{ fill: '#5B786F' }}> Back</ArrowBackIosIcon>
                        </IconButton>
                    </DialogTitle>
                    <DialogContent>
                        <DialogContentText className={styles.diatitle}>Confirm deletion of this employee from the employee list?</DialogContentText>
                    </DialogContent>
                    <DialogActions style={{ justifyContent: 'center' }}>
                        <Button style={{ background: '#5B786F', borderRadius: 30, width: 110, float: 'center' }} onClick={handleDelete} variant="contained">Yes</Button>
                        <Button style={{ color: '#5B786F', background: 'white', borderRadius: 30, width: 110, borderColor: '#5B786F' }} onClick={handleCloseDeleteDialog} variant="contained">No</Button>
                    </DialogActions>              
            </Dialog>
            {/* Edit Dialog */}
            <Dialog open={openEditDialog} onClose={handleCloseEditDialog} fullWidth maxWidth="sm" PaperProps={{ style: { borderRadius: 35, height: 650 } }}>
                <DialogTitle>
                    <IconButton onClick={handleCloseEditDialog} style={{ float: 'left' }}>
                            <ArrowBackIosIcon color="primary" style={{ fill: '#5B786F' }}></ArrowBackIosIcon>
                            Back
                        </IconButton>
                </DialogTitle>
                <DialogContent>
                    <DialogContentText className={styles.addtitle}>Edit employee’ information </DialogContentText>
                    <Stack spacing={2} sx={{ width: '500px', textAlign: 'center', margin: 'auto' }}>
                                                                        
                        <TextField sx={{ "& .MuiOutlinedInput-root": { "& > fieldset": { borderRadius: 35 } } }} variant="outlined" label="ID" value={newRow.id} onChange={handleInputChange} name="id" />
                        <TextField sx={{ "& .MuiOutlinedInput-root": { "& > fieldset": { borderRadius: 35 } } }} variant="outlined" label="Name" value={ newRow.name} onChange={handleInputChange} name="name" />
                        <TextField sx={{ "& .MuiOutlinedInput-root": { "& > fieldset": { borderRadius: 35 } } }} variant="outlined" label="Email" type="email" value={ newRow.email} onChange={handleInputChange} name="email" />
                        <TextField sx={{ "& .MuiOutlinedInput-root": { "& > fieldset": { borderRadius: 35 } } }} variant="outlined" label="Phone" value={newRow.phone} onChange={handleInputChange} name="phone" />
                        <TextField sx={{ "& .MuiOutlinedInput-root": { "& > fieldset": { borderRadius: 35 } } }} variant="outlined" label="Position" select value={newRow.position} onChange={handleInputChange} name="position">
                            <MenuItem value="employee">Employee</MenuItem>
                            <MenuItem value="manager">Manager</MenuItem>
                            <MenuItem value="accountant">Accountant</MenuItem>
                        </TextField>
                    </Stack>
                </DialogContent>
                <DialogActions>
                    <Button type="submit" style={{ background: '#5B786F', borderRadius: 30, width: 110, marginRight: 50 }} onClick={handleSave} variant="contained">Save</Button>
                </DialogActions>            
            </Dialog>
        </div>
    );
};

export default AdminEmployeeList;


