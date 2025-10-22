import { FormEvent, useEffect, useMemo, useState } from "react";
import FormGenerator from "../../../components/DynamicForms/FormGenerator";
import { useNavigate, useParams } from "react-router-dom";
import Swal from "sweetalert2";
import Loader from "../../../components/Loaders/Loader";
import CRUDServices from "../../../services/UMS/CRUDServices";
import "../../../styles/_tabs.scss"; // Create this CSS file
import GridLayoutResponsive from "../../../components/Generic/GridLayoutResponsive";
import { UserModel, useUserConfig } from "../../../models/UMS/userConfig";

const InsetUpdate = () => {
	const { id } = useParams();
	const navigate = useNavigate();
	const [model, setModel] = useState<any>();
	const [ready, setReady] = useState(false);
	const { formConfig, linkings } = useUserConfig();
	const [disableAttachment, setDisableAttachment] = useState(id == "new");
	const [activeTab, setActiveTab] = useState(0);

	const [gridItems, setGridItems] = useState<any[]>([]);

	const Service = new CRUDServices(linkings.crudUrl);

	const formItems = useMemo(() => {
		return Object.entries(formConfig).reduce((acc: any, [key, config]) => {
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

	const createGridItems = () => {

		const grid = [
			{
				id: 'metadata',
				content: (
					<div className="tile-content">
					<div className='widget-header'> Meta Data </div>
						<main className="product-management ">
							<article>
								<FormGenerator data={data}   ></FormGenerator>
							</article>

						</main>
					</div>
				),
				matrix: [
					[1, 1, 1],
					[1, 1, 1],
					[1, 1, 1],
					[1, 1, 1],
					[1, 1, 1],
					[1, 1, 1],
				],
				position: { row: 0, col: 0 },
				mobileOrder: 1
			},
				{
				id: 'chatHistory',
				content: (
					<div className="tile-content">
					<div className='widget-header'> Meta Data </div>
						<main className="product-management ">
							<article>
								<FormGenerator data={data}   ></FormGenerator>
							</article>

						</main>
					</div>
				),
				matrix: [
					[1, 1, 1],
					[1, 1, 1],
					[1, 1, 1],
					[1, 1, 1],
					[1, 1, 1],
					[1, 1, 1],
				],
				position: { row: 0, col: 3 },
				mobileOrder: 1
			}


		];
		setGridItems(grid);
	}

	useEffect(() => {
		if (id != "new") {
			Service.getById(id)
				.then((response: any) => {
					let result = response.data;
					let arr: UserModel = result;
					setModel(arr);
					createGridItems();
					setReady(true);
				})
				.catch((error: any) => {
					console.log(error);
				});
		} else {
			// setReady(true);
		}
	}, []);

	const submitHandler = (e: FormEvent<HTMLFormElement>) => {
		e.preventDefault();
		let fromdata: any = {};
		let formItems: any = e.target;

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
			if(key == "isactive"){
					fromdata[key] = (val == "true")?true:false;
			}
		}

		const operation = id == "new"
			? Service.insert({ ...fromdata, id: 0 })
			: Service.update(id, { ...fromdata, id });

		operation
			.then((response: any) => {
				Swal.fire("Record Saved!", "You clicked the button", "success");
				navigate(linkings.editCallBackPath);
			})
			.catch((error: any) => {
				Swal.fire({
					icon: "error",
					title: "Oops...",
					text: "Something went wrong!",
					footer: '<a href="#">Why do I have this issue?</a>',
				});
			});
	};


	return (

			<main className="product-management">
			<article>
				<FormGenerator data={data}></FormGenerator>
			</article>
		</main>


	
	);
};

export default InsetUpdate;