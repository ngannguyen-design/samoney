import React from "react";
import {
  Checkbox,
  TableCell,
  TableContainer,
  Table,
  TableBody,
  TableHead,
  TableRow,
  Paper,
} from "@mui/material";
import styles from "./SearchTable.module.css";

const SearchTable = ({ headers, rows }) => {
  console.log(rows);
  const BoldTableCell = ({ children, align }) => {
    return (
      <TableCell align={align} sx={{ fontSize: "18px", fontWeight: "bold" }}>
        {children}
      </TableCell>
    );
  };

  // console.log(rows)

  return (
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
          {rows.map((row, rowIndex) => (
            <TableRow key={rowIndex}>
              <TableCell align="center">{rowIndex + 1}</TableCell>
              {Object.values(row).map((data, index) => (
                <TableCell sx={{ fontSize: "18px" }} key={index} align="center">
                  {typeof data === "boolean" && (
                    <Checkbox
                      sx={{ width: "32px", height: "32px" }}
                      disabled
                      checked={data}
                    />
                  )}
                  {typeof data !== "boolean" && data}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default SearchTable;
