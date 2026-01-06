import React, { useState, useEffect } from "react";
import {
  Checkbox,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  IconButton,
  Paper,
  Stack,
  TableCell,
  TableContainer,
  Table,
  TableBody,
  TableRow,
  TableHead,
  TextField,
  MenuItem,
} from "@mui/material";
import ArrowBackIosIcon from "@mui/icons-material/ArrowBackIos";
import Filter from "../../components/FilterComponent/Filter.jsx";
import styles from "./CustomerList.module.css";
import searchPicture from "../../assets/undraw_undraw_undraw_undraw_undraw_undraw_undraw_undraw_undraw_search_engines_041x_-2-_cl95_o7o8_pigd_-1-_wbm3_t5p8_-1-_mt5l_-2-_dhxr_-2-_nmxe.svg";
import { useAuthContext } from "../../hooks/useAuthContext.js";

const CustomerList = () => {
  // Dữ liệu ban đầu
  const [rows, setRows] = useState([
    ["1", "Cly", "aaa@gmail.com", "000999111", "010040404"],
  ]);

  // Context xác thực
  // const { user } = useAuthContext();

  // Các biến trạng thái
  const [filteredRows, setFilteredRows] = useState(rows);
  const [openAddDialog, setOpenAddDialog] = useState(false);
  const [openEditDialog, setOpenEditDialog] = useState(false);
  const [openDeleteDialog, setOpenDeleteDialog] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [newRow, setNewRow] = useState({
    id: "",
    name: "",
    email: "",
    phone: "",
    identification: "",
  });
  const [selectedRows, setSelectedRows] = useState(new Set());

  // Các hàm xử lý
  const handleFilterChange = (filteredData) => setFilteredRows(filteredData);
  const handleOpenAddDialog = () => {
    setOpenAddDialog(true);
    setNewRow({ id: "", name: "", email: "", phone: "", identification: "" });
    setIsEdit(false);
  };
  const handleCloseAddDialog = () => setOpenAddDialog(false);

  // const handleOpenEditDialog = () => {
  //     if (selectedRows.size > 0) {
  //         const rowIndexToEdit = Array.from(selectedRows).pop();
  //         const rowToEdit = rows[rowIndexToEdit];
  //         setNewRow({
  //             id: rowToEdit[0],
  //             name: rowToEdit[1],
  //             email: rowToEdit[2],
  //             phone: rowToEdit[3],
  //             identification: rowToEdit[4],
  //             address: rowToEdit[5],
  //             birthday: rowToEdit[6]
  //         });
  //         setOpenEditDialog(true);
  //         setIsEdit(true);
  //     }
  // };

  const handleOpenEditDialog = () => {
    if (selectedRows.size > 0) {
      const rowIndexToEdit = Array.from(selectedRows).pop();
      const rowToEdit = rows[rowIndexToEdit];

      // SỬA LẠI ĐOẠN NÀY
      setNewRow({
        id: rowToEdit[0], // Index 0: ID
        identification: rowToEdit[1], // Index 1: Là CCCD
        name: rowToEdit[2], // Index 2: Là Tên
        email: rowToEdit[3], // Index 3: Là Email
        phone: rowToEdit[4], // Index 4: Là SĐT

        // Các trường này API chưa trả về nên để trống hoặc logic khác
        address: rowToEdit[5] || "",
        birthday: rowToEdit[6] || "",
      });

      setOpenEditDialog(true);
      setIsEdit(true);
    }
  };

  const handleSave = async () => {
    let updatedRows = [...rows];
    if (isEdit && selectedRows.size > 0) {
      const rowIndexToUpdate = Array.from(selectedRows).pop();
      updatedRows[rowIndexToUpdate] = Object.values(newRow);
    } else {
      updatedRows.push(Object.values({ ...newRow }));
    }

    const { makh } = await fetch("http://localhost:4000/api/customers", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        ...newRow,
      }),
    });
    setRows(updatedRows);
    setFilteredRows(updatedRows);

    setNewRow({ id: "", name: "", email: "", phone: "", identification: "" });
    setIsEdit(false);
    setOpenAddDialog(false);
    setOpenEditDialog(false);
    setSelectedRows(new Set());
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewRow((prevState) => ({ ...prevState, [name]: value }));
  };

  const handleCloseEditDialog = () => setOpenEditDialog(false);
  const handleOpenDeleteDialog = () => setOpenDeleteDialog(true);
  const handleCloseDeleteDialog = () => setOpenDeleteDialog(false);

  //   const handleDelete = () => {
  //     const updatedRows = rows.filter((_, index) => !selectedRows.has(index));
  //     console.log(updatedRows);
  //     setRows(updatedRows);
  //     setFilteredRows(updatedRows);
  //     setSelectedRows(new Set());
  //     handleCloseDeleteDialog();
  //   };

  const handleDelete = async () => {
    // 1. Lấy danh sách các dòng đang chọn
    const selectedIndices = Array.from(selectedRows);

    // 2. Lấy ra ID của khách hàng (Cột đầu tiên - index 0)
    // Dựa vào code cũ: row = [makh, cccd, hoten, email, sdt] -> makh là row[0]
    const idsToDelete = selectedIndices.map((index) => rows[index][0]);

    try {
      // 3. Gọi API xóa từng người (hoặc gửi 1 mảng ID nếu backend hỗ trợ)
      for (const id of idsToDelete) {
        const res = await fetch(`http://localhost:4000/api/customers/${id}`, {
          method: "DELETE",
        });

        if (!res.ok) {
          // Nếu xóa thất bại (ví dụ khách đang có sổ tiết kiệm)
          const data = await res.json();
          alert(
            `Không thể xóa khách hàng ID ${id}: ${data.error || "Lỗi server"}`
          );
          return; // Dừng lại không xóa giao diện
        }
      }

      // 4. Nếu xóa API thành công thì mới xóa trên giao diện
      const updatedRows = rows.filter((_, index) => !selectedRows.has(index));
      setRows(updatedRows);
      setFilteredRows(updatedRows);
      setSelectedRows(new Set()); // Reset lựa chọn
      handleCloseDeleteDialog();

      alert("Xóa thành công!");
    } catch (error) {
      console.error("Lỗi khi xóa:", error);
      alert("Lỗi kết nối Server!");
    }
  };

  const handleRowClick = (rowIndex) => {
    setSelectedRows((prevSelectedRows) => {
      const updatedSelectedRows = new Set(prevSelectedRows);
      if (updatedSelectedRows.has(rowIndex)) {
        updatedSelectedRows.delete(rowIndex);
      } else {
        updatedSelectedRows.add(rowIndex);
      }
      return updatedSelectedRows;
    });
  };

  const handleDoubleClick = (rowIndex) => {
    setSelectedRows((prevSelectedRows) => {
      const updatedSelectedRows = new Set(prevSelectedRows);
      updatedSelectedRows.delete(rowIndex);
      return updatedSelectedRows;
    });
  };

  // Hiệu ứng
  useEffect(() => {
    setFilteredRows(rows);
  }, [rows]);

  useEffect(() => {
    (async function () {
      const res = await fetch("http://localhost:4000/api/customers", {
        method: "GET",
      });
      const json = await res.json();
      // console.log(json);
      if (res.ok) {
        let datas = [];
        json.forEach((elem) => {
          console.log(elem);
          datas.push([elem.makh, elem.cccd, elem.hoten, elem.email, elem.sdt]);
        });
        // console.log(datas)
        setRows([...datas]);
      }
    })();
  }, []);

  const headers = [
    "NO.",
    "Customer ID",
    "Citizen identification",
    "Name",
    "Email",
    "Phone Number",
  ];
  const BoldTableCell = ({ children, align }) => (
    <TableCell align={align} sx={{ fontSize: "18px", fontWeight: "bold" }}>
      {children}
    </TableCell>
  );

  return (
    <div>
      <img className={styles.pic} src={searchPicture} alt="searchPic" />
      <div className={styles.text}>Customer list</div>
      <div className={styles.container}>
        <div className={styles.filtext}>
          {/* <Filter rows={rows} onFilterChange={handleFilterChange} /> */}
          <Stack direction="row" spacing={2}>
            <Button
              onClick={handleOpenAddDialog}
              className={styles.addbtn}
              variant="contained"
            >
              Add
            </Button>
            <Button
              onClick={handleOpenDeleteDialog}
              className={styles.dltbtn}
              variant="contained"
            >
              Delete
            </Button>
            <Button
              onClick={handleOpenEditDialog}
              className={styles.editbtn}
              variant="contained"
            >
              Edit
            </Button>
          </Stack>
        </div>
        <TableContainer component={Paper} className={styles.boxbc}>
          <Table>
            <TableHead>
              <TableRow>
                {headers.map((header) => (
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
                  className={
                    selectedRows.has(rowIndex) ? styles.selectedRow : ""
                  }
                  hover
                >
                  <TableCell align="center">{rowIndex + 1}</TableCell>
                  {row.map((data, cellIndex) => (
                    <TableCell
                      sx={{ fontSize: "18px" }}
                      key={cellIndex}
                      align="center"
                    >
                      {typeof data === "boolean" ? (
                        <Checkbox
                          sx={{ width: "32px", height: "32px" }}
                          disabled
                          checked={data}
                        />
                      ) : (
                        data
                      )}
                    </TableCell>
                  ))}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </div>
      {/* Add dialog */}
      <Dialog
        open={openAddDialog}
        onClose={handleCloseAddDialog}
        fullWidth
        maxWidth="sm"
        PaperProps={{ style: { borderRadius: 35, height: 650 } }}
      >
        <DialogTitle>
          <IconButton onClick={handleCloseAddDialog} style={{ float: "left" }}>
            <ArrowBackIosIcon
              color="primary"
              style={{ fill: "#5B786F" }}
            ></ArrowBackIosIcon>
            Back
          </IconButton>
        </DialogTitle>
        <DialogContent>
          <DialogContentText className={styles.addtitle}>
            Add a customer{" "}
          </DialogContentText>
          <Stack
            spacing={2}
            sx={{ width: "500px", textAlign: "center", margin: "auto" }}
          >
            {/* <TextField sx={{ "& .MuiOutlinedInput-root": { "& > fieldset": { borderRadius: 35 } } }} variant="outlined" label="ID" value={newRow.id} onChange={handleInputChange} name="id" /> */}
            <TextField
              sx={{
                "& .MuiOutlinedInput-root": {
                  "& > fieldset": { borderRadius: 35 },
                },
              }}
              variant="outlined"
              label="Name"
              value={newRow.name}
              onChange={handleInputChange}
              name="name"
            />
            <TextField
              sx={{
                "& .MuiOutlinedInput-root": {
                  "& > fieldset": { borderRadius: 35 },
                },
              }}
              variant="outlined"
              label="Email"
              type="email"
              value={newRow.email}
              onChange={handleInputChange}
              name="email"
            />
            <TextField
              sx={{
                "& .MuiOutlinedInput-root": {
                  "& > fieldset": { borderRadius: 35 },
                },
              }}
              variant="outlined"
              label="Phone"
              value={newRow.phone}
              onChange={handleInputChange}
              name="phone"
            />
            <TextField
              sx={{
                "& .MuiOutlinedInput-root": {
                  "& > fieldset": { borderRadius: 35 },
                },
              }}
              variant="outlined"
              label="Citizen identification"
              value={newRow.identification}
              onChange={handleInputChange}
              name="identification"
            />
            {/* <TextField sx={{ "& .MuiOutlinedInput-root": { "& > fieldset": { borderRadius: 35 } } }} variant="outlined" label="Address" value={ newRow.address} onChange={handleInputChange} name="address" /> */}
            {/* <TextField sx={{ "& .MuiOutlinedInput-root": { "& > fieldset": { borderRadius: 35 } } }} variant="outlined" label="Birthday" value={newRow.birthday} onChange={handleInputChange} name="birthday"   InputLabelProps={{shrink: true,}}  type="date" /> */}
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button
            type="submit"
            style={{
              background: "#5B786F",
              borderRadius: 30,
              width: 110,
              marginRight: 50,
            }}
            onClick={handleSave}
            variant="contained"
          >
            {isEdit ? "Save" : "Add"}
          </Button>
        </DialogActions>
      </Dialog>
      <Dialog
        open={openDeleteDialog}
        onClose={handleCloseDeleteDialog}
        fullWidth
        maxWidth="md"
        PaperProps={{ style: { borderRadius: 50, height: 300 } }}
      >
        <DialogTitle>
          <IconButton
            onClick={handleCloseDeleteDialog}
            style={{ float: "left" }}
          >
            <ArrowBackIosIcon color="primary" style={{ fill: "#5B786F" }}>
              {" "}
              Back
            </ArrowBackIosIcon>
          </IconButton>
        </DialogTitle>
        <DialogContent>
          <DialogContentText className={styles.diatitle}>
            Confirm deletion of this customer from the employee list?
          </DialogContentText>
        </DialogContent>
        <DialogActions style={{ justifyContent: "center" }}>
          <Button
            style={{
              background: "#5B786F",
              borderRadius: 30,
              width: 110,
              float: "center",
            }}
            onClick={handleDelete}
            variant="contained"
          >
            Yes
          </Button>
          <Button
            style={{
              color: "#5B786F",
              background: "white",
              borderRadius: 30,
              width: 110,
              borderColor: "#5B786F",
            }}
            onClick={handleCloseDeleteDialog}
            variant="contained"
          >
            No
          </Button>
        </DialogActions>
      </Dialog>
      {/* Edit Dialog */}
      <Dialog
        open={openEditDialog}
        onClose={handleCloseEditDialog}
        fullWidth
        maxWidth="sm"
        PaperProps={{ style: { borderRadius: 35, height: 650 } }}
      >
        <DialogTitle>
          <IconButton onClick={handleCloseEditDialog} style={{ float: "left" }}>
            <ArrowBackIosIcon
              color="primary"
              style={{ fill: "#5B786F" }}
            ></ArrowBackIosIcon>
            Back
          </IconButton>
        </DialogTitle>
        <DialogContent>
          <DialogContentText className={styles.addtitle}>
            Edit customer’ information{" "}
          </DialogContentText>
          <Stack
            spacing={2}
            sx={{ width: "500px", textAlign: "center", margin: "auto" }}
          >
            <TextField
              sx={{
                "& .MuiOutlinedInput-root": {
                  "& > fieldset": { borderRadius: 35 },
                },
              }}
              variant="outlined"
              label="ID"
              value={newRow.id}
              onChange={handleInputChange}
              name="id"
            />

            <TextField
              sx={{
                "& .MuiOutlinedInput-root": {
                  "& > fieldset": { borderRadius: 35 },
                },
              }}
              variant="outlined"
              label="Name"
              value={newRow.name}
              onChange={handleInputChange}
              name="name"
            />
            <TextField
              sx={{
                "& .MuiOutlinedInput-root": {
                  "& > fieldset": { borderRadius: 35 },
                },
              }}
              variant="outlined"
              label="Email"
              type="email"
              value={newRow.email}
              onChange={handleInputChange}
              name="email"
            />
            <TextField
              sx={{
                "& .MuiOutlinedInput-root": {
                  "& > fieldset": { borderRadius: 35 },
                },
              }}
              variant="outlined"
              label="Phone"
              value={newRow.phone}
              onChange={handleInputChange}
              name="phone"
            />
            <TextField
              sx={{
                "& .MuiOutlinedInput-root": {
                  "& > fieldset": { borderRadius: 35 },
                },
              }}
              variant="outlined"
              label="Citizen identification"
              value={newRow.identification}
              onChange={handleInputChange}
              name="identification"
            />
            <TextField
              sx={{
                "& .MuiOutlinedInput-root": {
                  "& > fieldset": { borderRadius: 35 },
                },
              }}
              variant="outlined"
              label="Address"
              value={newRow.address}
              onChange={handleInputChange}
              name="address"
            />
            <TextField
              sx={{
                "& .MuiOutlinedInput-root": {
                  "& > fieldset": { borderRadius: 35 },
                },
              }}
              variant="outlined"
              label="Birthday"
              value={newRow.birthday}
              onChange={handleInputChange}
              InputLabelProps={{ shrink: true }}
              name="birthday"
              type="date"
            />
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button
            type="submit"
            style={{
              background: "#5B786F",
              borderRadius: 30,
              width: 110,
              marginRight: 50,
            }}
            onClick={handleSave}
            variant="contained"
          >
            Save
          </Button>
        </DialogActions>
      </Dialog>
    </div>
  );
};

export default CustomerList;
