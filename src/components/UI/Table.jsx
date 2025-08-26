import { useTable } from "react-table";
import {
  Table as MUITable,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  styled,
  Tooltip,
} from "@mui/material";

export const Table = ({ columns, data = [] }) => {
  const { getTableProps, getTableBodyProps, headerGroups, rows, prepareRow } =
    useTable({
      columns,
      data,
    });

  return (
    <StyledTableContainer component={Paper}>
      <StyledMui {...getTableProps()}>
        <TableHead>
          {headerGroups?.map((headerGroup, i) => (
            <TableRow
              {...headerGroup.getHeaderGroupProps()}
              key={headerGroup.id || i}
            >
              {headerGroup.headers.map((column, j) => (
                <TableCell {...column.getHeaderProps()} key={column.id || j}>
                  {column.render("Header")}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableHead>

        <TableBody {...getTableBodyProps()}>
          {rows?.map((row, i) => {
            prepareRow(row);
            return (
              <TableRow {...row.getRowProps()} key={row.id || i}>
                {row.cells.map((cell, j) => (
                  <TableCell {...cell.getCellProps()} key={cell.column.id || j}>
                    {console.log(cell.render("Cell"))}
                    {cell.render("Cell").props.cell.column.id === "password" ? (
                      <Tooltip title={cell.render("Cell")}>
                        {cell
                          .render("Cell")
                          .props.row.original.password.slice(0, 10) + "..."}
                      </Tooltip>
                    ) : (
                      cell.render("Cell")
                    )}
                  </TableCell>
                ))}
              </TableRow>
            );
          })}
        </TableBody>
      </StyledMui>
    </StyledTableContainer>
  );
};

const StyledTableContainer = styled(TableContainer)({
  margin: "20px",
  borderRadius: "10px",
  border: "1px solid #D4D4D4",
  backgroundColor: "#FFFFF",
  width: "1140px",
  height: "587px",
  borderRadius: "10px",
  borderWidth: "1px",
});

const StyledMui = styled(MUITable)({
  width: "100%",
  border: "none",
  backgroundColor: "#FFFFFF",
  "& thead th": {
    borderBottom: "none",
    fontWeight: "bold",
    color: "#010106",
  },
  "& tbody tr:nth-of-type(2n)": {
    backgroundColor: "#1A237E12", // Цвет фона для 2-й, 4-й, 6-й и т. д. строки
  },
  "& tbody td": {
    border: "none",
    color: "#010106",
  },
});
