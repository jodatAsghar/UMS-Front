import Swal from "sweetalert2";


export interface GetByIdResponse {
    status: boolean,
    data: any
}

class InsertUpdateHelper {

    async loadById(id: any, Service: any): Promise<GetByIdResponse> {
        if (id !== "new") {
            try {
                const data = await Service.getById(id);
                return {
                    status: true,
                    data: data
                };
            } catch (error) {
                return {
                    status: false,
                    data: null
                };
            }
        } else {
            return {
                status: true,
                data: null
            };
        }
    }


    operationHandler = async (formItems: any, id: any, Service: any) => {

        let fromdata: any = {};

        for (let index = 0; index < formItems.length; index++) {
            const element = formItems[index];
            let key: any = element.id.split("-")[0];
            let val: any = (element.value == "") ? null : element.value;
            if (key != "") {
                fromdata[key] = val;
            }
            if (key == "roleId") {
                fromdata[key] = val.split(",");
            }
        }

        const operation = id == "new"
            ? Service.insert({ ...fromdata, id: 0 })
            : Service.update(id, { ...fromdata, id });

        operation
            .then((response: any) => {
                Swal.fire("Record Saved!", "You clicked the button", "success");
                // navigate(linkings.editCallBackPath);
            })
            .catch((error: any) => {
                Swal.fire({
                    icon: "error",
                    title: "Oops...",
                    text: "Something went wrong!",
                    footer: '<a href="#">Why do I have this issue?</a>',
                });
            });

    }




}

export default new InsertUpdateHelper();