import { FormEvent, useEffect, useState } from "react";
import FormGenerator from "../../../components/DynamicForms/FormGenerator";
import { useNavigate, useParams } from "react-router-dom";
import Swal from "sweetalert2";
import Loader from "../../../components/Loaders/Loader";
import { GroupModel } from "../../../models/UMS/UMSModels";
import GroupService from "../../../services/UMS/GroupService";
import { FormHelper } from "../../../components/DynamicForms/FormHelper";


const InsetUpdateUser = () => {
	const { id } = useParams();
	const navigate = useNavigate();
	const [user, setUser] = useState<GroupModel>();
	const [emp, setEmp] = useState<GroupModel>();
	const [ready, setReady] = useState(false);

	let formItems: any = {
		id: {
			type: "text",
			caption: "",
			value: user?.id,
			show: false,
			required: false,
			disabled: false,
		},
		name: {
			type: "text",
			caption: "Name",
			value: user?.name,
			show: true,
			required: true,
			disabled: false,
		},
		description: {
			type: "text",
			caption: "Description",
			value: user?.description,
			show: true,
			required: true,
			disabled: false
		},
	};

	const data = {
		title: "Manage Group ",
		code: id,
		test: formItems,
		handleSubmit: (event: FormEvent<HTMLFormElement>) => submitHandler(event)

	}

	useEffect(() => {
		if (id != "new") {
			GroupService.getById(id)
				.then((response: any) => {
					let result = response.data;
					let arr: GroupModel = result;
					setUser(arr);
					setReady(true);
					// console.log(arr);
					setEmp(arr);
				})
				.catch((error: any) => {
					console.log(error);
				});
		}
		else {
			setReady(true);
		}

	}, []);



	const submitHandler = (e: FormEvent<HTMLFormElement>) => {
		e.preventDefault();

			let formHelper:FormHelper  =  new FormHelper();
				let fromdata = formHelper.generateFormJson(e);

		// let fromdata: any = {};

		// let formItems: any = e.target;
		// for (let index = 0; index < formItems.length; index++) {
		// 	const element = formItems[index];
		// 	let key: any = element.id.split("-")[0];
		// 	let val: any = element.value;
		// 	if (key != "") {
		// 		fromdata[key] = val;
		// 	}
		// 	if (key == "roleId") {
		// 		fromdata[key] = val.split(",");
		// 	}
		// }

		if (id == "new") {
			console.log("Add New");
			fromdata.id = 0;
			GroupService.insert(fromdata)
				.then((response: any) => {
					Swal.fire("Record Saved!", "You clicked the button", "success");
					navigate("/ums/group");
				})
				.catch((error: any) => {
					Swal.fire({
						icon: "error",
						title: "Oops...",
						text: "Something went wrong!",
						footer: '<a href="#">Why do I have this issue?</a>',
					});
				});
		} else {
			console.log("Update Existing");
			fromdata.id = id;
			GroupService.update(id, fromdata)
				.then((response: any) => {
					Swal.fire("Record Saved!", "You clicked the button", "success");
					navigate("/ums/group");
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

	};

	return (

		(ready) ?
			<div>
				<main className="product-management">
					<article>
						{/* <div>{id}</div> */}
						<FormGenerator data={data}  ></FormGenerator>
					</article>
				</main>
			</div> : <Loader />
	);

}

export default InsetUpdateUser;