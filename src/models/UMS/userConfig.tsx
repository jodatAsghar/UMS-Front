import { MRT_ColumnDef } from "material-react-table";
import { useMemo } from "react";
import ClientSideHelper from "../../services/Helper/ClientSideHelper";

export const userLinks = {
  servicePath: "ums/user",
  modelName: "user",
  deleteSuccessMessage: "User Successfully Deleted!",
  addButtonPath: "/ums/user/new",
  editPath: "/ums/user",
  crudUrl: "ums/user",
  title: "Manage Users",
  editCallBackPath: "/ums/user"
};

export const userInitialState = {
  columnVisibility: {
    id: false,
    departmentId: false,
    organizationId: false,
    createDate: false,
    updateDate: false
  }
};

export interface UserModel {
  id: number;
  firstname?: string | null;
  lastname?: string | null;
  email?: string | null;
  isactive?: boolean | null;
  contactInfo?: string | null;
  desigination?: string | null;
  departmentId?: number | null;
  bio?: string | null;
  avatar?: string | null;
  location?: string | null;
  joinDate?: Date | null;
  organizationId?: number | null;
  website?: string | null;
  createDate?: Date | null;
  updateDate?: Date | null;
}

export const userTableColumns: MRT_ColumnDef<UserModel>[] = [
  {
    header: 'ID',
    accessorKey: 'id',
    size: 50,
  },
  {
    header: 'Name',
    accessorFn: (row) => `${row.firstname || ''} ${row.lastname || ''}`.trim(),
    size: 150,
  },
  {
    header: 'Email',
    accessorKey: 'email',
    size: 200,
  },
  {
    header: 'Active',
    accessorKey: 'isactive',
    Cell: ({ cell }) => (
      <span style={{ color: cell.getValue() ? 'green' : 'red' }}>
        {cell.getValue() ? 'Yes' : 'No'}
      </span>
    ),
    size: 80,
  },
  {
    header: 'Designation',
    accessorKey: 'desigination',
    size: 120,
  },
  {
    header: 'Department',
    accessorKey: 'departmentId',
    size: 120,
  },
  {
    header: 'Location',
    accessorKey: 'location',
    size: 120,
  },
  {
    header: 'Join Date',
    accessorKey: 'joinDate',
   Cell: ({ cell }) => {
         const dateValue = cell.getValue<Date | string>();
         return ClientSideHelper.formatDate(dateValue);
       },
    size: 120,
  },
  {
    header: 'Contact',
    accessorKey: 'contactInfo',
    size: 150,
  },
  {
    header: 'Created',
    accessorKey: 'createDate',
    Cell: ({ cell }) => {
          const dateValue = cell.getValue<Date | string>();
          return ClientSideHelper.formatDate(dateValue);
        },
    size: 180,
  },
  {
    header: 'Updated',
    accessorKey: 'updateDate',
   Cell: ({ cell }) => {
         const dateValue = cell.getValue<Date | string>();
         return ClientSideHelper.formatDate(dateValue);
       },
    size: 180,
  },
  {
    header: 'Avatar',
    accessorKey: 'avatar',
    Cell: ({ cell }) => (
      cell.getValue<string>() ? (
        <img 
          src={"https://dev.giscentral.com/DAREngiServices/uploads/avatar/"+cell.getValue<string>()} 
          alt="Avatar" 
          style={{ width: 40, height: 40, borderRadius: '50%' }} 
        />
      ) : null
    ),
    size: 80,
  }
];

export const userFormConfig = {
  id: {
    type: "text",
    caption: "ID",
    show: false,
    required: false,
    disabled: true,
  },
  firstname: {
    type: "text",
    caption: "First Name",
    show: true,
    required: true,
    disabled: false,
  },
  lastname: {
    type: "text",
    caption: "Last Name",
    show: true,
    required: true,
    disabled: false,
  },
  email: {
    type: "email",
    caption: "Email",
    show: true,
    required: true,
    disabled: false,
  },
  isactive: {
    type: "select",
    caption: "Active",
    show: true,
    required: false,
    disabled: false,
    url:"localdata",
    ddlList:[{id:true, name:"Active"}, {id:false, name:"Not Active"}]
  },
  contactInfo: {
    type: "text",
    caption: "Contact Info",
    show: true,
    required: false,
    disabled: false,
  },
  desigination: {
    type: "text",
    caption: "Designation",
    show: true,
    required: false,
    disabled: false,
  },
  departmentId: {
    type: "select",
    caption: "Department ID",
    show: true,
    required: false,
    disabled: false,
    url:"department"
  },
  bio: {
    type: "textarea",
    caption: "Bio",
    show: true,
    required: false,
    disabled: false,
  },
  avatar: {
    type: "file",
    caption: "Avatar Image",
    show: false,
    required: false,
    disabled: false,
    accept: "image/*"
  },
  location: {
    type: "text",
    caption: "Location",
    show: true,
    required: false,
    disabled: false,
  },
  joinDate: {
    type: "date",
    caption: "Join Date",
    show: true,
    required: false,
    disabled: false,
  },
  organizationId: {
    type: "select",
    caption: "Organization ID",
    show: true,
    required: false,
    disabled: false,
    url:"organization"
  },
  website: {
    type: "url",
    caption: "Website",
    show: true,
    required: false,
    disabled: false,
  },
  createDate: {
    type: "datetime",
    caption: "Created Date",
    show: false,
    required: false,
    disabled: true,
  },
  updateDate: {
    type: "datetime",
    caption: "Updated Date",
    show: false,
    required: false,
    disabled: true,
  }
};

export const useUserConfig = () => {
  const columns = useMemo(() => userTableColumns, []);
  
  return {
    columns,
    formConfig: userFormConfig,
    initialState: userInitialState,
    linkings: userLinks
  };
};