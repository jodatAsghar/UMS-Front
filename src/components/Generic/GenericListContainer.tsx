import React, { Fragment, useEffect, useMemo, useState } from "react";
import {
    MRT_ColumnDef,
    MRT_ColumnFiltersState,
    MRT_PaginationState,
    MRT_RowData,
    MRT_SortingState,
} from "material-react-table";
import { PageParams } from "../../models/Helper/PageParams";
import { PaginateResponse } from "../../models/Helper/Pagination";
import Swal from "sweetalert2";
import GenericPaginatedTable from "../../components/TablesView/GenericPaginatedTable";
import { Link, useNavigate } from "react-router-dom";
import { FaPlus } from "react-icons/fa";
import CRUDServices from "../../services/UMS/CRUDServices";
import AuthenticationService from "../../services/Auth/AuthenticationService";
import ClientSideHelper from "../../services/Helper/ClientSideHelper";
import { Button } from "@mui/material";

type NavigateFunction = (param:any) => void;

interface GenericListContainerProps<T extends MRT_RowData> {
    columns: MRT_ColumnDef<T>[];
    initialState:any;
    servicePath: string;
    modelName: string;
    deleteSuccessMessage?: string;
    addButtonPath?:string | NavigateFunction;
    editPath?: string | NavigateFunction;
    predefinedQuery?:any[];
    resetPass?: string;
    recordPerPage?:number;
    otherMethods?:object;
    // onEdit?: (model: T) => void;
    // onView?: (model: T) => void;
    // reviseResponse?: (response: any) => any;
}

function GenericListContainer<T  extends MRT_RowData> ({
    columns,
    servicePath,
    initialState,
    modelName,
    deleteSuccessMessage = "",
    addButtonPath = "",
    editPath = "",
    predefinedQuery = [],
    resetPass = "",
    recordPerPage,
    otherMethods,
    // onEdit,
    // onView,
    // reviseResponse = defaultReviseResponse,
}: GenericListContainerProps<T >) {
    const [tableData, setTableData] = useState<T[]>([]);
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
    const [columnFilters, setColumnFilters] = useState<MRT_ColumnFiltersState>([]);
    const [globalFilter, setGlobalFilter] = useState("");
    const [sorting, setSorting] = useState<MRT_SortingState>([]);
    const [pagination, setPagination] = useState<MRT_PaginationState>({
        pageIndex: 0,
        pageSize: (recordPerPage)?recordPerPage:12,
    });

    const service = new CRUDServices(servicePath);
    const navigate = useNavigate();

    function getAxiosParams(pageParams: PageParams) {
        const params = new URLSearchParams();
        params.append("pageNumber", (pagination.pageIndex + 1).toString());
        params.append("pageSize", pagination.pageSize.toString());
    
        if (globalFilter) params.append("searchTerm", globalFilter);

        let newColFilter =  columnFilters
        if (predefinedQuery.length > 0){
            newColFilter = newColFilter.concat(predefinedQuery)
        }


        if (newColFilter.length > 0){
            params.append("columnFilters", JSON.stringify(newColFilter ?? []));
        }
           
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
    }, [pagination.pageIndex, pagination.pageSize, globalFilter, columnFilters, sorting]);

    function defaultReviseResponse(response: any) {
        const pagination = response.headers["pagination"];
        if (pagination) {
            response.data = new PaginateResponse(
                response.data,
                JSON.parse(pagination)
            );
            return response;
        }
        return response;
    }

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

        service.getall(params).then((results: any) => {
            let arr: T[] = [];
            results = defaultReviseResponse(results);
            let data: any = results.data;
            setTableData(data.items);
            setRowCount(data.metaData.totalCount);
            setIsLoading(false);
            setIsRefetching(false);
        });
    };

    const handleDelete = (model: T) => {
        Swal.fire({
            title: "Are you sure?",
            text: `You won't be able to revert this ${modelName} deletion!`,
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, delete it!",
        }).then((result) => {
            if (result.isConfirmed) {
                service.delete((model as any).id).then((results: any) => {
                    Swal.fire(deleteSuccessMessage, "", "success");
                    getData();
                });
            }
        });
    };

    const handleEdit = (model: T) => {

        let modelId = (model as any).id;

        (typeof editPath === 'function') ?
            editPath(modelId): navigate(`${editPath}/${modelId}`);
    };

    const handleAddClick = (e: any) => {


         (typeof addButtonPath === 'function') ?
            addButtonPath("new"): navigate(addButtonPath);
    };

    // const handleView = (model: T) => {
    //     // if (onView) {
    //     // onView(model);
    //     // }
    // };

    // const handlePasswordReset = (model: T , event: React.FormEvent) => {
    //     event.preventDefault();

    //     let delid = (model as any).id;

    //     const getPassword: string = ClientSideHelper.generateRandomPassword();

    //     Swal.fire({
    //         title: "Are you sure Wanted to Set below Password?",
    //         text: getPassword,
    //         icon: "warning",
    //         showCancelButton: true,
    //         confirmButtonColor: "#3085d6",
    //         cancelButtonColor: "#d33",
    //         confirmButtonText: "Yes, Update",
    //     }).then((result) => {
    //         if (result.isConfirmed) {

    //             let obj: any = {
    //                 id: delid,
    //                 password: getPassword
    //             }
    //             AuthenticationService.setDefualtPassword(obj)
    //                 .then((response: any) => {
    //                     Swal.fire({
    //                         title: "Password Updated!",
    //                         text: "Password has been  Updated.",
    //                         icon: "success",
    //                         timer: 2000,
    //                     }).then((result) => {
    //                         // navigate("/admin/employees");
    //                     });
    //                 })
    //                 .catch((error: any) => {
    //                     Swal.fire({
    //                         icon: "error",
    //                         title: "Oops...",
    //                         text: "Something went wrong!",
    //                         footer: '<a href="#">Why do I have this issue?</a>'
    //                     });
    //                 });
    //         }
    //     });
    // };

    return (
        <section>
            {addButtonPath && (
                <div className="ownerInfo-addButton-div">
                            <Button className="create-product-btn theme-button" id="responsible" onClick={handleAddClick} ><FaPlus /></Button>
                        </div>
                // <div className="table-insertButton">
                //     <Link to={addButtonPath} className="create-product-btn">
                //         <FaPlus />
                //     </Link>
                // </div>
            )}
            <div>
                <Fragment>
                    <GenericPaginatedTable
                        columns={columns}
                        initalState={initialState}
                        data={tableData}
                        isLoading={isLoading}
                        isError={isError}
                        isRefetching={isRefetching}
                        rowCount={rowCount}
                        pagination={pagination}
                        columnFilters={columnFilters}
                        globalFilter={globalFilter}
                        sorting={sorting}
                        onPaginationChange={setPagination}
                        onColumnFiltersChange={setColumnFilters}
                        onGlobalFilterChange={setGlobalFilter}
                        onSortingChange={setSorting}
                        onDelete={(deleteSuccessMessage)?handleDelete:undefined}
                        onEdit={(editPath)?handleEdit:undefined}
                        otherMethods={otherMethods}
                        // // onView={handleView}
                        // {...(resetPass && { onResetPassword: handlePasswordReset })}
                    />
                </Fragment>
            </div>
        </section>
    );
}

export default GenericListContainer;