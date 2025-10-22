import { MRT_ColumnDef } from "material-react-table";
import { useMemo } from "react";

export const initialState: any = {
   columnVisibility: { id: false }
};


export const linkings: any = {

    servicePath: "/department",
    modelName: "department",
    deleteSuccessMessage: "Department Deleted Successfully",
    addButtonPath: "/ums/dept/new",
    editPath: "/ums/dept",
    crudUrl: "/department",
    title: "Manage Department"

}

export interface DepartmentModel {
    id: number;               // Department ID
    departmentId: string;
    departmentCode: string;              // Department code (e.g., "HR", "IT")
    departmentName: string;              // Department name
    description?: string;      // Optional description
    headOfDepartment?: string; // Name or ID of department head
    contactEmail?: string;     // Department contact email
    contactPhone?: string;     // Department contact phone
    createdAt?: string;         // ISO date string when department was created
    updatedAt?: string;        // ISO date string when last updated
    guid?: string;              // Unique GUID for the department
}


export const tableColumns: MRT_ColumnDef<DepartmentModel>[] = [
    {
        header: 'ID',
        accessorKey: 'id',
        size: 50, // compact column
    },
    {
        header: 'Code',
        accessorKey: 'departmentCode',
    },
    {
        header: 'Department Name',
        accessorKey: 'departmentName',
        size: 200, // wider column
    },
    {
        header: 'Description',
        accessorKey: 'description',
        Cell: ({ cell }) => (
            <span title={cell.getValue<string>()}>
                {cell.getValue<string>()?.substring(0, 50)}{cell.getValue<string>()?.length > 50 ? '...' : ''}
            </span>
        ),
    },
    {
        header: 'Head',
        accessorKey: 'headOfDepartment',
    },
    {
        header: 'Contact Email',
        accessorKey: 'contactEmail',
    },
    // {
    //   header: 'Status',
    //   accessorKey: 'isActive',
    //   Cell: ({ cell }) => (
    //     <span style={{ color: cell.getValue() ? 'green' : 'red' }}>
    //       {cell.getValue() ? 'Active' : 'Inactive'}
    //     </span>
    //   ),
    // },
    {
        header: 'Created At',
        accessorKey: 'createdAt',
        Cell: ({ cell }) => new Date(cell.getValue<string>()).toLocaleDateString(),
    },
];


export const formConfig = {

    id: {
			type: "text",
			caption: "",
			// value: model?.id,
			show: false,
			required: false,
			disabled: false,
		},
		departmentCode: {
			type: "text",
			caption: "Department Code",
			// value: model?.departmentCode,
			show: true,
			required: true,
			disabled: false,
		},
		departmentName: {
			type: "text",
			caption: "Department Name",
			// value: model?.departmentName,
			show: true,
			required: true,
			disabled: false
		},
		contactEmail: {
			type: "text",
			caption: "Contact Email",
			// value: model?.contactEmail,
			show: true,
			required: true,
			disabled: false  //(id=="new")?false:true,
		},
		contactPhone: {
			type: "text",
			caption: "Contact Phone",
			// value: model?.contactPhone,
			show: true,
			required: true,
			disabled: false  //(id=="new")?false:true,
		},

		description: {
			type: "text",
			caption: "Description",
			// value: model?.description,
			show: true,
			required: true,
			disabled: false  //(id=="new")?false:true,
		},
		headOfDepartment: {
			type: "text",
			caption: "Head Of Department",
			// value: model?.headOfDepartment,
			show: true,
			required: true,
			disabled: false  //(id=="new")?false:true,
		},
		// headOfDepartment: {
		// 	type: "text",
		// 	caption: "Head Of Department",
		// 	value: model?.,
		// 	show: true,
		// 	required: true,
		// 	disabled: false  //(id=="new")?false:true,
		// },
 
};


export const useDepartmentConfig = () => {
  const columns = useMemo(() => tableColumns, []);
  
  return {
    columns,
    formConfig: formConfig,
    initialState: initialState,
    linkings:linkings
    // Add other configs as needed
  };
};