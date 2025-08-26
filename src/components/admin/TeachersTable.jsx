import { useState } from "react";
import {
  TableContainer,
  Table as MuiTable,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  IconButton,
} from "@mui/material";
import { Icons } from "../../assets";

export const Table = ({
  data,
  columns,
  onEdit,
  onDelete,
  showActions = true,
}) => {
  const [visiblePasswords, setVisiblePasswords] = useState({});

  const handleEdit = (row) => {
    onEdit?.(row.id);
  };

  const handleDelete = (id) => {
    onDelete(id);
  };

  const togglePasswordVisibility = (id) => {
    setVisiblePasswords((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const renderPasswordCell = (value, row) => {
    return visiblePasswords[row.id] ? value : "•".repeat(value.length);
  };

  return (
    <TableContainer>
      <MuiTable>
        <TableHead>
          <TableRow>
            {columns.map((column) => (
              <TableCell key={column.key}>{column.header}</TableCell>
            ))}
            {showActions && <TableCell>Действия</TableCell>}
          </TableRow>
        </TableHead>
        <TableBody>
          {data?.map((row) => (
            <TableRow key={row.id}>
              {columns.map((column) => (
                <TableCell key={column.key}>
                  {column.key === "password"
                    ? renderPasswordCell(row[column.key], row)
                    : column.renderCell
                      ? column.renderCell(row)
                      : row[column.key]}
                </TableCell>
              ))}
              {showActions && (
                <TableCell>
                  <IconButton onClick={() => togglePasswordVisibility(row.id)}>
                    <Icons.Eyes />
                  </IconButton>
                  <IconButton onClick={() => handleEdit(row)}>
                    <Icons.Change />
                  </IconButton>
                  <IconButton onClick={() => handleDelete(row.id)}>
                    <Icons.Delete />
                  </IconButton>
                </TableCell>
              )}
            </TableRow>
          ))}
        </TableBody>
      </MuiTable>
    </TableContainer>
  );
};
