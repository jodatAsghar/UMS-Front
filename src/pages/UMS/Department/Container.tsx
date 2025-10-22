import React, { Fragment, useEffect, useMemo, useState } from "react";
import { MRT_ColumnDef } from "material-react-table";
import GenericListContainer from "../../../components/Generic/GenericListContainer";
import { DepartmentModel, useDepartmentConfig } from "../../../models/UMS/departmentConfig";


function Container() {

  const { columns, initialState, linkings } = useDepartmentConfig();

  return (
    <div className="overall-outlet-container">

      <GenericListContainer<DepartmentModel>
        columns={columns}
        initialState={initialState}
        servicePath={linkings.servicePath}
        modelName={linkings.modelName}
        deleteSuccessMessage={linkings.deleteSuccessMessage}
        addButtonPath={linkings.addButtonPath}
        editPath={linkings.editPath}
        otherMethods={[]}
      // resetPass="/ums/user/resetPass"
      />
    </div>

  );
}
export default Container;