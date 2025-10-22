import React, { useEffect, useMemo, useState } from "react";
import CardSearch from "../../../components/Search/CardSearch";
import CRUDServices from "../../../services/UMS/CRUDServices";
import GenericListContainer from "../../../components/Generic/GenericListContainer";
import PermissionService from "../../../services/UMS/AssignmentService";
import { GroupModel, PermissionAssignmentModel, PermissionModel } from "../../../models/UMS/UMSModels";
import { MRT_ColumnDef } from "material-react-table";
import PermissionAssignmentDialog from "../../../components/Dialogue/PermissionAssignmentDialog";
import { Link } from "react-router-dom";
import { FaPlus } from "react-icons/fa";
import AssignmentDialog from "../../../components/Dialogue/AssignmentDialog";
import AssignmentService from "../../../services/UMS/AssignmentService";
import Swal from "sweetalert2";

function GroupContainer() {
  const [ready, setReady] = useState(false);
  const [groupData, setGroupData] = useState<any>(null);

  const [dialogOpen, setDialogOpen] = useState(false);
  const [permissions, setPermissions] = useState<PermissionAssignmentModel[]>([]);
  const [selectedGroupId, setSelectedGroupId] = useState<number | null>(null);
  const [selectedGroupName, setSelectedGroupName] = useState<string>('');



  const grpcolumns = useMemo<MRT_ColumnDef<GroupModel>[]>(
    () => [
      {
        header: "Id",
        accessorKey: "id",
      },
      {
        header: "Name",
        accessorKey: "name",
      },
      {
        header: "Description",
        accessorKey: "description",
      }
    ],
    []
  );
  const onClickHandler = (data: any) => {
    let groupId: number = data.id;
    console.log(data);
    AssignmentService.getByGroupId(groupId).then((response: any) => {
      let result = response.data;
      result.forEach((item: any) => {
        item["groupId"] = groupId; // Modify an existing property
      });
      setPermissions(result);
      setSelectedGroupId(groupId);
      setSelectedGroupName(data.name);
      setDialogOpen(true);
    })
      .catch((error: any) => {
        console.log(error);
      });
  };

  const fetchData = async () => {
    try {
      const Service = new CRUDServices("/ums/group");
      const results = await Service.fetchAll();
      setGroupData(results.data);
    } catch (error) {
      console.error("Fetch error:", error);
    } finally {
      setReady(true);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  if (!ready) {
    return <div>Loading...</div>;
  }


  const handleSavePermissions = async (data: any) => {
    console.log(data);
    AssignmentService.assignPermissionToGroup(data).then((response: any) => {
      Swal.fire("Record Saved!", "You clicked the button", "success");
    }).catch((error: any) => {
      Swal.fire({
        icon: "error",
        title: "Oops...",
        text: "Something went wrong!",
        footer: '<a href="#">Why do I have this issue?</a>',
      });
    });
  };

  return (
    <div className="overall-outlet-container">
      {groupData ? (

        <div>
          <GenericListContainer<GroupModel>
            columns={grpcolumns}
            initialState={{
              columnVisibility: { id: false }, // Hide the 'id' column by default
            }}
            servicePath="/ums/group"
            modelName="group"
            deleteSuccessMessage="Group deleted successfully!"
            addButtonPath="/ums/group/new"
            editPath="/ums/group"
            otherMethods={[]}
          />
          <CardSearch data={groupData} clickHandler={onClickHandler} searchTitle="Groups" />
          <AssignmentDialog
            open={dialogOpen}
            onClose={() => setDialogOpen(false)}
            permissions={permissions}
            groupId={selectedGroupId || 0}
            groupName={selectedGroupName}
            title="Assing Group"
            // assignFrom="Permissions"
            // assignTo="Group"
            onSave={handleSavePermissions}
          />
        </div>
      ) : (
        <div>No data available</div>
      )}
    </div>
  );
}

export default GroupContainer;