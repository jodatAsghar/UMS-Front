import React from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  TableSortLabel,
  TablePagination,
  TextField,
  Box,
  Typography,
  styled
} from '@mui/material';

const FullWidthTableContainer = styled(TableContainer)({
  width: '100%',
  overflowX: 'hidden', // Disable horizontal scroll
  overflowY: 'auto',   // Keep vertical scroll
});

const FullWidthTable = styled(Table)({
  minWidth: '100%',    // Force table to use all available width
  tableLayout: 'fixed' // Ensures consistent column distribution
});

const HeaderCell = styled(TableCell)({
  fontWeight: 'bold',
  whiteSpace: 'nowrap',
  overflow: 'hidden',
  textOverflow: 'ellipsis'
});

const BodyCell = styled(TableCell)({
  whiteSpace: 'nowrap',
  overflow: 'hidden',
  textOverflow: 'ellipsis'
});

interface DataTableProps<T extends Record<string, any>> {
  data: T[];
  title?: string;
  defaultSortColumn?: keyof T;
  rowsPerPageOptions?: number[];
  searchable?: boolean;
}

const DataTable = <T extends Record<string, any>>({
  data,
  title = '',
  defaultSortColumn,
  rowsPerPageOptions = [5, 10, 25],
  searchable = true
}: DataTableProps<T>) => {
  const [order, setOrder] = React.useState<'asc' | 'desc'>('asc');
  const [orderBy, setOrderBy] = React.useState<keyof T>(defaultSortColumn || Object.keys(data[0] || {})[0]);
  const [page, setPage] = React.useState(0);
  const [rowsPerPage, setRowsPerPage] = React.useState(rowsPerPageOptions[0]);
  const [searchTerm, setSearchTerm] = React.useState('');

  if (!data || data.length === 0) {
    return <Typography variant="body1">No data available</Typography>;
  }

  const columns = Object.keys(data[0]);

  const handleRequestSort = (property: keyof T) => {
    const isAsc = orderBy === property && order === 'asc';
    setOrder(isAsc ? 'desc' : 'asc');
    setOrderBy(property);
  };

  const handleChangePage = (event: unknown, newPage: number) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event: React.ChangeEvent<HTMLInputElement>) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const filteredData = data.filter((row) =>
    searchable
      ? Object.values(row).some(
          (value) =>
            value?.toString().toLowerCase().includes(searchTerm.toLowerCase())
        )
      : true
  );

  const sortedData = filteredData.sort((a, b) => {
    if (a[orderBy] < b[orderBy]) {
      return order === 'asc' ? -1 : 1;
    }
    if (a[orderBy] > b[orderBy]) {
      return order === 'asc' ? 1 : -1;
    }
    return 0;
  });

  const paginatedData = sortedData.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  );

  return (
    <Box sx={{ 
      width: '100%',
      display: 'flex',
      flexDirection: 'column',
      overflow: 'hidden'
    }}>
      {title && (
        <Typography variant="h5" gutterBottom>
          {title}
        </Typography>
      )}

      {searchable && (
        <TextField
          className='searchDataTable'
          label="Search"
          variant="outlined"
          margin="normal"
          value={searchTerm}
          onChange={(e) => {
            setSearchTerm(e.target.value);
            setPage(0);
          }}
        />
      )}

      <Paper  sx={{ 
        width: '100%',
        mb: 2,
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden'
      }}>.
         <FullWidthTableContainer>
          <FullWidthTable stickyHeader aria-labelledby="tableTitle">
            <TableHead>
              <TableRow>
                {columns.map((column) => (
                  <TableCell
                    key={column.toString()}
                    sortDirection={orderBy === column ? order : false}
                  >
                    <TableSortLabel
                      active={orderBy === column}
                      direction={orderBy === column ? order : 'asc'}
                      onClick={() => handleRequestSort(column)}
                    >
                      {column.toString().replace(/_/g, ' ')}
                    </TableSortLabel>
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {paginatedData.map((row, index) => (
                <TableRow hover key={index}>
                  {columns.map((column) => (
                    <TableCell key={column.toString()}>
                      {row[column]?.toString() || '-'}
                    </TableCell>
                  ))}
                </TableRow>
              ))}
            </TableBody>
        </FullWidthTable>
        </FullWidthTableContainer>
        <TablePagination
          rowsPerPageOptions={rowsPerPageOptions}
          component="div"
          count={filteredData.length}
          rowsPerPage={rowsPerPage}
          page={page}
          onPageChange={handleChangePage}
          onRowsPerPageChange={handleChangeRowsPerPage}
        />
      </Paper>
    </Box>
  );
};

export default DataTable;