import React, { Fragment, useEffect, useMemo, useState } from "react";
import "../../styles/_table.scss"
import { UsersModel } from "../../models/UMS/UMSModels"
import { PageParams } from "../../models/Helper/PageParams";
import {
    MRT_ColumnDef,
    MRT_ColumnFiltersState,
    MRT_PaginationState,
    MRT_SortingState,
    MaterialReactTable,
} from "material-react-table";
import Box from "@mui/material/Box";
import Paper from "@mui/material/Paper";
import { PaginateResponse } from "../../models/Helper/Pagination";
import { Link } from "react-router-dom";
import { FaEdit, FaTrash } from "react-icons/fa";
import Swal from "sweetalert2";
import { IconButton } from "@mui/material";
import { Delete, Edit, Visibility } from "@mui/icons-material";



interface Props {
}

function PaginatedTable(props: Props) {
    const { } = props


    const [tableData, setTableData] = useState<UsersModel[]>([]);
    const [userParams, setParams] = useState<PageParams>({
        orderBy: "",
        pageNumber: 1,
        pageSize: 10,
        searchTerm: "",
        columnFilters: "",
    });
    const [isError, setIsError] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [isRefetching, setIsRefetching] = useState(false);
    const [rowCount, setRowCount] = useState(0);
    const [columnFilters, setColumnFilters] = useState<MRT_ColumnFiltersState>(
        []
    );
    const [globalFilter, setGlobalFilter] = useState("");
    const [sorting, setSorting] = useState<MRT_SortingState>([]);
    const [pagination, setPagination] = useState<MRT_PaginationState>({
        pageIndex: 0,
        pageSize: 10,
    });

    function getAxiosParams(pageParams: PageParams) {
        const params = new URLSearchParams();
        params.append("pageNumber", (pagination.pageIndex + 1).toString());
        params.append("pageSize", pagination.pageSize.toString());

        if (globalFilter) params.append("searchTerm", globalFilter);
        if (columnFilters.length > 0)
            params.append("columnFilters", JSON.stringify(columnFilters ?? []));
        if (sorting.length > 0)
            params.append("orderBy", JSON.stringify(sorting ?? []));

        return params;
    }

    useEffect(() => {
        if (columnFilters.length > 0) {
            setPagination((prevstate) => {
                return {
                    ...prevstate,
                    pageIndex: 0,
                };
            });
        }
        getData();
    }, [
        pagination.pageIndex,
        pagination.pageSize,
        globalFilter,
        columnFilters,
        sorting,
    ]);
    const reviseResponse = (response: any) => {
        const pagination = response.headers["pagination"];
        if (pagination) {
            response.data = new PaginateResponse(
                response.data,
                JSON.parse(pagination)
            );
            return response;
        }
        return response;
    };

    let source: any;
    const getData = async () => {
        if (!tableData.length) {
            setIsLoading(true);
        } else {
            setIsRefetching(true);
        }
        if (source) {
            source.cancel();
        }
        const params = getAxiosParams(userParams);
        // UserService.getPaginatedUser(params).then((results: any) => {
        //     let arr: UsersModel[] = [];
        //     results = reviseResponse(results);
        //     let data: any = results.data;
        //     setTableData( data.items);
        //     setRowCount(data.metaData.totalCount);
        //     setIsLoading(false);
        //     setIsRefetching(false);
        // });
    };


    const columns = useMemo<MRT_ColumnDef<UsersModel>[]>(
        () => [
            {
                header: "Id",
                accessorKey: "id",
            },
            {
                header: "First Name",
                accessorKey: "firstname",
            },
            {
                header: "Last Name",
                accessorKey: "lastname",
            },
            {
                header: "Email",
                accessorKey: "email",
            }
        ],

        []
    );

    const buttonClickHandler = (event: any) => {
        event.preventDefault();
        let delid = event.currentTarget.id;
        Swal.fire({
            title: "Are you sure?",
            text: "You won't be able to revert this!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, delete it!",
        }).then((result) => {
            if (result.isConfirmed) {

            }
        });
    };



    return (
        <Fragment>
            <Paper>
                <Box>
                    <MaterialReactTable
                        columns={columns}
                        data={tableData}
                        //enableRowSelection
                        //getRowId={(row) => row.customerName}
                        initialState={{ showColumnFilters: false }}
                        manualFiltering
                        manualPagination
                        manualSorting
                        muiToolbarAlertBannerProps={
                            isError
                                ? {
                                    color: "error",
                                    children: "Error loading data",
                                }
                                : undefined
                        }
                        onColumnFiltersChange={setColumnFilters}
                        onGlobalFilterChange={setGlobalFilter}
                        onPaginationChange={setPagination}
                        onSortingChange={setSorting}
                        rowCount={rowCount}
                        state={{
                            columnFilters,
                            globalFilter,
                            isLoading,
                            pagination,
                            showAlertBanner: isError,
                            showProgressBars: isRefetching,
                            sorting,
                        }}
                        muiTablePaperProps={{
                            elevation: 0,
                            sx: { borderRadius: "0", border: "1px solid #8d8c8c5e" },
                        }}
                        enableFullScreenToggle={false}
                        enableDensityToggle={false}
                        enableGrouping
                        enableStickyHeader
                        enableRowActions
                        enableSorting={false}
                        displayColumnDefOptions={{
                            "mrt-row-actions": {
                                header: "", //change header text
                            },
                        }}
                        positionActionsColumn="last"
                        renderRowActions={({ row }) => (
                            <div className="flex gap-1 navigationbox">
                                {/* Edit Button - Navigates to edit page */}
                                <IconButton
                                    onClick={() => {
                                        const userId = row.original.id; // Assuming 'id' is your user identifier
                                        //   router.push(`/users/edit/${userId}`); // Using Next.js router
                                    }}
                                    aria-label="Edit"
                                >
                                    <Edit fontSize="small" />
                                </IconButton>

                                {/* Delete Button - Opens confirmation dialog */}
                                <IconButton
                                    onClick={() => {
                                        const userId = row.original.id;
                                        if (confirm(`Delete user ${userId}?`)) {
                                            // handleDeleteUser(userId);
                                        }
                                    }}
                                    aria-label="Delete"
                                    color="error"
                                >
                                    <Delete fontSize="small" />
                                </IconButton>

                                {/* Additional Button (e.g., View Details) */}
                                <IconButton
                                    onClick={() => {
                                        const userId = row.original.id;
                                        //   router.push(`/users/${userId}`);
                                    }}
                                    aria-label="View"
                                >
                                    <Visibility fontSize="small" />
                                </IconButton>
                            </div>
                        )}
                    />
                </Box>
            </Paper>
        </Fragment>
    )
}

export default PaginatedTable
