import Swal from "sweetalert2"


class MessageHelper {

    updateSuccessAlert = (title: any = "Record Updated!", message: any = "Record Updated Successfully") => {
        Swal.fire(title ?? "Record Updated!", message ?? "Record Updated Successfully", "success");
    }
    deleteSuccessAlert = (title: any, message: any) => {

    }
    insertSuccessAlert = (title: any, message: any) => {
        Swal.fire(title ?? "Record Updated!", message ?? "Record Updated Successfully", "success");
    }

    insertErrorAlert = (error: any) => {
         if (error.response.data != undefined && error.response.data != "") {
            let responsedMessage = error.response.data;
            Swal.fire(responsedMessage.status.toString(), responsedMessage.message, "warning");
        } else {
            let responsedMessage = error;
            Swal.fire(responsedMessage.status.toString(), responsedMessage.message, "warning");
        }
    }

    updateErrorAlert = (error: any) => {

        if (error.response.data != undefined && error.response.data != "") {
            let responsedMessage = error.response.data;
            Swal.fire(responsedMessage.status, responsedMessage.message, "warning");
        } else {
            let responsedMessage = error;
            Swal.fire(responsedMessage.status.toString(), responsedMessage.message, "warning");
        }


    }

    fetchError = (error: any) => {

        let responsedMessage = error.response.data;
        Swal.fire(responsedMessage.status, responsedMessage.message, "warning");

    }

}


export default new MessageHelper();