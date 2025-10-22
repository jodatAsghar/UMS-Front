import React from "react";
import "../../styles/_table.scss";
import {
  MRT_Cell,
  MRT_Column,
  MRT_ColumnDef,
  MRT_ColumnFiltersState,
  MRT_PaginationState,
  MRT_Row,
  MRT_SortingState,
  MRT_TableInstance,
  MaterialReactTable,
  useMaterialReactTable,
} from "material-react-table";
import Box from "@mui/material/Box";
import Paper from "@mui/material/Paper";
import { IconButton, Tooltip, useMediaQuery, useTheme } from "@mui/material";
import { Delete, Edit, Visibility } from "@mui/icons-material";
import { FaAsterisk } from "react-icons/fa";

interface TableAction<T> {
  icon: React.ReactNode;
  toolTip: string;
  method: (row: T) => void;
  color?: "error" | "inherit" | "primary" | "secondary" | "success" | "info" | "warning";
}


interface GenericPaginatedTableProps<T extends Record<string, any>> {
  columns: MRT_ColumnDef<T>[];
  data: T[];
  initalState: any;
  isLoading: boolean;
  isError: boolean;
  isRefetching: boolean;
  rowCount: number;
  pagination: MRT_PaginationState;
  columnFilters: MRT_ColumnFiltersState;
  globalFilter: string;
  sorting: MRT_SortingState;
  onPaginationChange: (pagination: any) => void;
  onColumnFiltersChange: (filters: any) => void;
  onGlobalFilterChange: (filter: string) => void;
  onSortingChange: (sorting: any) => void;
  onEdit?: (row: T) => void;
  onDelete?: (row: T) => void;
  onView?: (row: T) => void;
  onResetPassword?: (row: T) => void;
  otherMethods?: any;
}

function GenericPaginatedTable<T extends Record<string, any>>({
  columns,
  initalState,
  data,
  isLoading,
  isError,
  isRefetching,
  rowCount,
  pagination,
  columnFilters,
  globalFilter,
  sorting,
  onPaginationChange,
  onColumnFiltersChange,
  onGlobalFilterChange,
  onSortingChange,
  onEdit,
  onDelete,
  onView,
  onResetPassword,
  otherMethods
}: GenericPaginatedTableProps<T>) {

   const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
const responsiveColumns = React.useMemo(() => {
  if (isMobile) {
    return columns.map(column => ({
      ...column,
      Cell: (props: {
        cell: MRT_Cell<T>;
        column: MRT_Column<T>;
        row: MRT_Row<T>;
        table: MRT_TableInstance<T>;
        renderedCellValue: React.ReactNode;
      }) => (
        <div data-label={props.column.columnDef.header}>
          {column.Cell 
            ? column.Cell(props)
            : props.renderedCellValue}
        </div>
      ),
      size: 200
    }));
  }
  return columns;
}, [columns, isMobile]);



  const renderRowActions = ({ row }: { row: { original: T } }) => {
    const actions: TableAction<T>[] = [
      onEdit && {
        icon: <Edit fontSize="small" />,
        toolTip: "Edit",
        method: onEdit,
      },
      onDelete && {
        icon: <Delete fontSize="small" />,
        toolTip: "Delete",
        method: onDelete,
        color: "error",
      },
      onView && {
        icon: <Visibility fontSize="small" />,
        toolTip: "View",
        method: onView,
      },
      onResetPassword && {
        icon: (
          <>
            <FaAsterisk />
            <FaAsterisk />
          </>
        ),
        toolTip: "Reset Password",
        method: onResetPassword,
      },
      ...otherMethods
    ].filter(Boolean) as TableAction<T>[];


      
    return (
      <div className="flex gap-1 navigationbox">
        {actions.map((action, index) => (
          <Tooltip key={index} title={action.toolTip}>
            <IconButton
              size={isMobile ? "small" : "medium"}
              onClick={() => action.method(row.original)}
              aria-label={action.toolTip}
              color={action.color}
            >
              {action.icon}
            </IconButton>
          </Tooltip>
        ))}
      </div>
    );
  };


   const table = useMaterialReactTable({
    columns: responsiveColumns,
    data,
    initialState: {
      ...initalState,
      density: isMobile ? 'compact' : 'comfortable',
    },
    manualFiltering: true,
    manualPagination: true,
    manualSorting: true,
    muiToolbarAlertBannerProps: isError
      ? { color: "error", children: "Error loading data" }
      : undefined,
    onColumnFiltersChange,
    onGlobalFilterChange,
    onPaginationChange,
    onSortingChange,
    rowCount,
    state: {
      columnFilters,
      globalFilter,
      isLoading,
      pagination,
      showAlertBanner: isError,
      showProgressBars: isRefetching,
      sorting,
    },
    muiTablePaperProps: {
      elevation: 0,
      sx: { 
        borderRadius: "0", 
        border: "1px solid #8d8c8c5e",
        width: '100%',
        overflowX: 'auto'
      },
    },
    muiTableContainerProps: {
      sx: { maxWidth: '100vw' },
    },
    enableFullScreenToggle: true,
    enableDensityToggle: true,
    enableGrouping: !isMobile,
    enableStickyHeader: true,
    enableRowActions: !!onEdit || !!onDelete || !!onView || !!onResetPassword || (otherMethods?.length ?? 0) > 0,
    enableSorting: true,
    displayColumnDefOptions: {
      "mrt-row-actions": {
        header: "",
        size: isMobile ? 80 : 120,
      },
    },
    positionActionsColumn: "last",
    renderRowActions,
    layoutMode: isMobile ? 'grid' : 'semantic',
    enableColumnResizing: !isMobile,
    enableColumnOrdering: !isMobile,
    enableColumnFilters: !isMobile,
    enableHiding: !isMobile,
  });


  
  return (
      <div className="theme-dark">
      <Paper>
        <Box sx={{ width: '100%', overflow: 'hidden' }}>
          <MaterialReactTable table={table} />
        </Box>
      </Paper>
    </div>
  );
}

export default GenericPaginatedTable;