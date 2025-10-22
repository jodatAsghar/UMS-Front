import React, { useMemo, useState } from 'react';
import {
  MaterialReactTable,
  type MRT_ColumnDef,
  type MRT_Row,
} from 'material-react-table';
import { Box, Button, IconButton, Tooltip } from '@mui/material';
import { Edit, Delete } from '@mui/icons-material';

type Person = {
  id: string;
  name: string;
  age: number;
  email: string;
};

const InlineCrud = () => {
  // Data state
  const [data, setData] = useState<Person[]>([
    { id: '1', name: 'John', age: 25, email: 'john@example.com' },
    { id: '2', name: 'Jane', age: 30, email: 'jane@example.com' },
    { id: '3', name: 'Bob', age: 40, email: 'bob@example.com' },
  ]);

  // Columns definition
  const columns = useMemo<MRT_ColumnDef<Person>[]>(
    () => [
      {
        accessorKey: 'name',
        header: 'Name',
        size: 150,
      },
      {
        accessorKey: 'age',
        header: 'Age',
        size: 80,
      },
      {
        accessorKey: 'email',
        header: 'Email',
        size: 200,
      },
    ],
    [],
  );

  // Handle saving edits
  const handleSaveRow = ({ row, values }: { row: MRT_Row<Person>; values: Person }) => {
    setData(data.map((person) => (person.id === row.original.id ? values : person)));
  };

  // Handle deleting a row
  const handleDeleteRow = (row: MRT_Row<Person>) => {
    if (!confirm(`Are you sure you want to delete ${row.original.name}?`)) {
      return;
    }
    setData(data.filter((person) => person.id !== row.original.id));
  };

  return (
    <MaterialReactTable
      columns={columns}
      data={data}
      enableEditing
      enableRowActions
      renderRowActions={({ row, table }) => (
        <Box sx={{ display: 'flex', gap: '1rem' }}>
          <Tooltip title="Edit">
            <IconButton onClick={() => table.setEditingRow(row)}>
              <Edit />
            </IconButton>
          </Tooltip>
          <Tooltip title="Delete">
            <IconButton color="error" onClick={() => handleDeleteRow(row)}>
              <Delete />
            </IconButton>
          </Tooltip>
        </Box>
      )}
      onEditingRowSave={handleSaveRow}
      renderTopToolbarCustomActions={() => (
        <Button
          color="primary"
          onClick={() => {
            const newId = (data.length + 1).toString();
            setData([
              ...data,
              { id: newId, name: '', age: 0, email: '' },
            ]);
          }}
          variant="contained"
        >
          Add New
        </Button>
      )}
    />
  );
};

export default InlineCrud;