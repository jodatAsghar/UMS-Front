import React, { Fragment, useEffect, useMemo, useState } from "react";
import { MRT_ColumnDef } from "material-react-table";
import GenericListContainer from "../../../components/Generic/GenericListContainer";
import Loader from "../../../components/Loaders/Loader";
import { UserModel, useUserConfig } from "../../../models/UMS/userConfig";
import AssignmentDialog from "../../../components/Dialogue/AssignmentDialog";
import { GroupAssignmentModel } from "../../../models/UMS/UMSModels";
import AssignmentService from "../../../services/UMS/AssignmentService";
import Swal from "sweetalert2";
import AuthenticationService from "../../../services/Auth/AuthenticationService";
import ClientSideHelper from "../../../services/Helper/ClientSideHelper";
import { FaAsterisk, FaFlagUsa, FaObjectGroup } from "react-icons/fa";
import MessageHelper from "../../../services/Helper/MessageHelper";


function Container() {

  const { columns, initialState, linkings } = useUserConfig();
  const [ready, setReady] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [dialogueData, setDialogueData] = useState<GroupAssignmentModel[]>([]);
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [selectedName, setSelectedName] = useState<string>('');
  const [dialogeTitle, setDialogeTitle] = useState<string>('');




  useEffect(() => {

    setReady(true)


  }, [])


  const resetPassWord = (model: any) => {
    let delid = (model as any).id;
    const getPassword: string = ClientSideHelper.generateRandomPassword();
    Swal.fire({
      title: "Are you sure Wanted to Set below Password?",
      text: getPassword,
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, Update",
    }).then((result: any) => {
      if (result.isConfirmed) {

        let obj: any = {
          id: delid,
          password: getPassword
        }
        AuthenticationService.setDefualtPassword(obj)
          .then((response: any) => {
            Swal.fire({
              title: "Password Updated!",
              text: "Password has been  Updated.",
              icon: "success",
              timer: 2000,
            }).then((result) => {
              // navigate("/admin/employees");
            });
          })
          .catch((error: any) => {
            Swal.fire({
              icon: "error",
              title: "Oops...",
              text: "Something went wrong!",
              footer: '<a href="#">Why do I have this issue?</a>'
            });
          });
      }
    });
  };

  const handleAssignDialogue = (data: any) => {

    let uId: number = data.id;
    console.log(data.id);
    AssignmentService.getByUserId(uId).then((response: any) => {
      let result = response.data;

      result.forEach((item: any) => {
        item["userId"] = uId; // Modify an existing property
      });
      setDialogueData(result);
      setSelectedId(uId);
       setDialogeTitle("Assign Groups to The User")
      setSelectedName(data.name);
      setDialogOpen(true);
    })
      .catch((error: any) => {
        console.log(error);
      });

  }


  const handleDialogueSave = (data: any) => {
    // console.log(data);

    if (dialogeTitle.indexOf("Groups") > -1){
    AssignmentService.assignGroupToUser(data).then((response: any) => {
      Swal.fire("Record Saved!", "You clicked the button", "success");
    }).catch((error: any) => {
      Swal.fire({
        icon: "error",
        title: "Oops...",
        text: "Something went wrong!",
        footer: '<a href="#">Why do I have this issue?</a>',
      });
    });
    }
    else{

      // assinguserservices
      
      // RequestServices.post("service/assinguserservices", data).then((response: any) => {
      //   MessageHelper.updateSuccessAlert();
      // }).catch((error: any) => {
      //     MessageHelper.updateErrorAlert(error);
      //   });



    }
  
  }

  const handleAssignServicesDialogue = (data: any) => {

    let uId: number = data.id;
    console.log(data.id);
   
  }






  return (
    (ready) ?
      <div className="overall-outlet-container">



        <GenericListContainer<UserModel>
          columns={columns}
          initialState={initialState}
          servicePath={linkings.servicePath}
          modelName={linkings.modelName}
          deleteSuccessMessage={linkings.deleteSuccessMessage}
          addButtonPath={linkings.addButtonPath}
          editPath={linkings.editPath}
          otherMethods={[{ "icon": <FaAsterisk fontSize="small" />, "toolTip": "ResetPassword..", "method": resetPassWord }, { "icon": <FaObjectGroup fontSize="small" />, "toolTip": "Assign Group..", "method": handleAssignDialogue }]}
        />
        <AssignmentDialog
          open={dialogOpen}
          onClose={() => setDialogOpen(false)}
          permissions={dialogueData}
          groupId={selectedId || 0}
          groupName={selectedName}
          title={dialogeTitle}
          onSave={handleDialogueSave}
        />
      </div>
      : <Loader />

  );
}
export default Container;