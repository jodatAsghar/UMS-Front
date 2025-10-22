import { FormEvent, useEffect, useMemo, useState } from "react";
import CRUDServices from "../../../services/UMS/CRUDServices";
import { DepartmentModel, useDepartmentConfig } from "../../../models/UMS/departmentConfig";
import { useNavigate, useParams } from "react-router-dom";
import { FormHelper } from "../../../components/DynamicForms/FormHelper";
import Swal from "sweetalert2";
import FormGenerator from "../../../components/DynamicForms/FormGenerator";
import Loader from "../../../components/Loaders/Loader";


const InsetUpdate = () => {
	const { id } = useParams();
	const navigate = useNavigate();
	const [model, setModel] = useState<any>();
	const [ready, setReady] = useState(false);

	const { formConfig, linkings } = useDepartmentConfig();


	const Service =  new CRUDServices(linkings.crudUrl);


	const formItems = useMemo(() => {
		return Object.entries(formConfig).reduce((acc:any, [key, config]) => {
			acc[key] = {
				...config,
				value: model?.[key] ?? '',
			};
			return acc;
		}, {});
	}, [model]);


	const data = {
		title: linkings.title,
		code: id,
		test: formItems,
		handleSubmit: (event: FormEvent<HTMLFormElement>) => submitHandler(event)

	}

	useEffect(() => {
		if (id != "new") {
			Service.getById(id)
				.then((response: any) => {
					let result = response.data;
					let arr: DepartmentModel = result;
					setModel(arr);
					setReady(true);
					// console.log(arr);
					// setEmp(arr);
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
		// let val: any = (element.value == "")? null:element.value;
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
			Service.insert(fromdata)
				.then((response: any) => {
					Swal.fire("Record Saved!", "You clicked the button", "success");
					navigate("/ums/dept");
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
			Service.update(id, fromdata)
				.then((response: any) => {
					Swal.fire("Record Saved!", "You clicked the button", "success");
					navigate("/ums/dept");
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
						<FormGenerator data={data}  ></FormGenerator>
					</article>
				</main>
			</div> : <Loader />
	);

}

export default InsetUpdate;