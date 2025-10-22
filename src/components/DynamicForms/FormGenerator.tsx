import { ChangeEvent, useEffect, useState, useLayoutEffect } from "react";
import Loader from "../Loaders/Loader";
import Select from "react-select";
import { components, OptionProps } from 'react-select';
import HelperService from "../../services/Helper/HelperService";
// import MapEditor from "../Maps/OL/MapEditor";

const CheckboxOption = (props: OptionProps<any, true>) => {
	const { innerRef, innerProps, isSelected, data } = props;
	return (
		<div
			ref={innerRef}
			{...innerProps}
			style={{
				display: 'flex',
				alignItems: 'center',
				padding: 10,
				cursor: 'pointer',
				backgroundColor: isSelected ? '#e0e0e0' : 'white',
			}}
		>
			<input
				type="checkbox"
				checked={isSelected}
				style={{ marginRight: 10 }}
				onChange={(e) => e.stopPropagation()}
			/>
			{data.name}
		</div>
	);
};


function FormGenerator({ data }: any, latlong?: any) {
	const [photo, setPhoto] = useState<string>();
	// const [dept, setDept] = useState<Department[]>([]);
	const [info, setInfo] = useState<any>({});
	const [formdata, setFormdata] = useState<any>([]);
	const [ready, setReady] = useState(false);
	const [selectedId, setSelectedId] = useState<string>("");
	const [selectedOptions, setSelectedOptions] = useState<any[]>([]);

	const changeImageHandler = (e: ChangeEvent<HTMLInputElement>) => {
		const file: File | undefined = e.target.files?.[0];

		const reader: FileReader = new FileReader();

		if (file) {
			reader.readAsDataURL(file);
			reader.onloadend = () => {
				if (typeof reader.result === "string") setPhoto(reader.result);
			};
		}
	};


	const loadSelectInfo = (data: any, url: any, value: any, caption: any, key: any, disabled?: boolean) => {
		var ddlItems: any[] = [];
		let input: any;
		ddlItems.push(
			<option key={key + "-0000"} value=""  >
				None
			</option>
		);
		data.forEach((element: any) => {
			ddlItems.push(
				<option key={element.id} value={element.id}  >
					{(url == "departments") ? element.description : element.name}
				</option>
			);
		});
		input = (<div id={key + "control-div"} key={key + "control-div"}>
			<label id={key + "-label"} key={key + "-label"}>{caption}</label>
			<select id={key + "-input"} key={key + "-input"} disabled={disabled} defaultValue={(value == "") ? "0" : value}     >{ddlItems}</select>
		</div>);
		return input;
	}


	const handleChange = (selected: any) => {
		setSelectedOptions(selected);
		let s: string = ""
		selected.map((item: any) => {
			if (s != "") {
				s = s + ","
			}
			s = s + item.id
		})
		setSelectedId(s)
	};


	const handleFeatureAdded = (domKey: any) => (feature: any) => {
		console.log('New feature added:', feature);
		// setLatLong(feature);
		const domElement: any = document.getElementById(domKey)



		domElement.value = feature;
	};

	const handleFeatureModified = (feature: any) => {
		console.log('Feature modified:', feature);
	};


	const loadMultiSelect = (data: any, disabled?: boolean, selectedValues?: any, key?: any) => {
		return <><Select
			isMulti
			options={data}
			value={selectedOptions}
			onChange={handleChange}
			isDisabled={disabled}
			components={{ Option: CheckboxOption }}
			getOptionLabel={(option) => option.id}
			getOptionValue={(option) => option.name}
			closeMenuOnSelect={false}
			hideSelectedOptions={false}
		/>
			<input id={key + "-input"} disabled value={selectedId} style={{ display: "none" }} />

		</>
	}


	const handleNumberInput = (e: React.KeyboardEvent<HTMLInputElement>) => {

	};


	const handleContentChange = (key: any, value: any) => {

		// let item:any = document.getElementById(key);
		// item.value  =  value;
		// formItems[key].value = value;
	}

	const handleInputChange = (key: any, value: any) => {

		// let item:any = document.getElementById(key);
		// item.value  =  value;
		// formItems[key].value = value;
	}



	// For text inputs with special validation
	const handleTextInput = (e: React.ChangeEvent<HTMLInputElement>) => {
		const { value } = e.target;
		// Add any text-specific validation here
		// Example: Prevent special characters
		//   if (/[^a-zA-Z0-9 ]/.test(value)) {
		//     e.target.value = value.replace(/[^a-zA-Z0-9 ]/g, '');
		//   }
	};


	const loadDom = () => {
		let items: any = [];
		let formItems = data.test;
		Object.keys(formItems).forEach((key) => {
			if (formItems[key].show == true) {
				let input: any;
				switch (formItems[key].type) {
					case "file": {
						input = (
							<div id={key} key={key}>
								<div id={key + "control-div"} key={key + "control-div"}>
									<label id={key + "-label"} key={key + "label"}>Photo</label>
									<input
										id={key + "-input"}
										key={key + "input"}
										required={formItems[key].required}
										type={formItems[key].type}
										disabled={formItems[key].disabled}
										onChange={changeImageHandler}
										accept="image/png, image/gif, image/jpeg"
									/>
								</div>
								<div key={key + "sampel"}>
									<img id="img" key={key + "image"} src={photo} alt="New Image" />
								</div>
							</div>
						);
						break;
					}
					case "select": {
						switch (formItems[key].url) {
							case "localdata":
								var ddlItems: any[] = [];
								formItems[key].ddlList.forEach((element: any) => {
									ddlItems.push(
										<option key={"lco"+element.id} value={element.id} selected={(formItems[key].value == element.id) ? true : false} >
											{element.name}
										</option>
									);
								});
								input = (<div id={key + "control-div"} key={key + "control-div"} >
									<label key={key + "-label"} id={key + "-label"}>{formItems[key].caption}</label>
									<select key={key + "-input"} id={key + "-input"} disabled={formItems[key].disabled}> {ddlItems}</select>
								</div>);
								break;
							default:
								input = loadSelectInfo(info[formItems[key].url], formItems[key].url,
									formItems[key].value, formItems[key].caption, key, formItems[key].disabled);
								break;
						}
						break;
					}
					case "multiselect": {
						input = loadMultiSelect(info[formItems[key].url], formItems[key].disabled, formItems[key].value, key)
						break;
					}
					case "map-point": {
						input =
							<>

								{/* <MapEditor
								key={key + "-map"}
									initialCenter={[45.1078,24.52]} // New York coordinates
									initialZoom={4}
									initialValue={formItems[key].value}
									onFeatureAdded={handleFeatureAdded(key + "-input")}
									onFeatureModified={handleFeatureModified}
								/>
								<div id={key + "control-div"} key={key + "-control-div"}>
									<label id={key + "-label"} key={key + "-label"}>{formItems[key].caption}</label>
									<input
									 key={key + "-input"}
										id={key + "-input"}
										required={formItems[key].required}
										type={formItems[key].type}
										disabled={formItems[key].disabled}
										defaultValue={formItems[key].value}
									/>
								</div> */}
							</>
						break;
					}
					case "richbox": {
						input = (
							<div id={key + "control-div"} key={key + "control-div"}>
								<label id={key + "-label"} key={key + "-label"}>
									{formItems[key].caption}
								</label>
								<textarea
									id={key + "-input"}
									key={key + "-input"}
									defaultValue={formItems[key].value || ''}
									onChange={(e) => handleContentChange(key, e.target.value)}
									disabled={formItems[key].disabled}
									style={{
										minHeight: '200px',
										width: '100%',
										border: '1px solid #ddd',
										padding: '10px',
										whiteSpace: 'pre-wrap', // Preserves newlines but doesn't add divs
										overflowY: 'auto',
										fontFamily: 'inherit' // Maintain consistent font
									}}
								/>
							</div>
						);
						break;
					}
					case "checkbox": {
						input = (
							<div id={key + "control-div"} key={key + "control-div"} className="form-control">
								<label id={key + "-label"} key={key + "-label"} className="checkbox-label">
									<input
										id={key + "-input"}
										key={key + "-input"}
										type="checkbox"
										value={formItems[key].value || false}
										disabled={formItems[key].disabled}
										// onChange={(e) =>  handleInputChange(key, e.target.checked)}
										required={formItems[key].required}
									/>
									<span>{formItems[key].caption}</span>
								</label>
							</div>
						);
						break;
					}


					// case "richbox": {
					// 	input = (
					// 		<div id={key + "control-div"} key={key + "control-div"} >
					// 			<label id={key + "-label"} key={key + "-label"}>{formItems[key].caption}</label>
					// 			<div
					// 				id={key + "-input-info"}
					// 				key={key + "-input-info"}
					// 				contentEditable={!formItems[key].disabled}
					// 				dangerouslySetInnerHTML={{ __html: formItems[key].value || '' }}
					// 				onBlur={(e) => handleContentChange(key + "-input", e.currentTarget.innerHTML )}
					// 				style={{
					// 					minHeight: '200px',
					// 					border: '1px solid #ddd',
					// 					padding: '10px',
					// 					overflowY: 'auto'
					// 				}}
					// 			/>
					// 			{/* {formItems[key].required && ( */}
					// 				<input
					// 				    id={key + "-input"}
					// 					key={key + "-input-hidden"}
					// 					type="hidden"
					// 					required
					// 					value={formItems[key].value || ''}
					// 				/>
					// 			{/* )} */}
					// 		</div>
					// 	);
					// 	break;
					// }
					default: {
						input = (
							<div id={key + "control-div"} key={key + "control-div"}>
								<label id={key + "-label"} key={key + "-label"}>{formItems[key].caption}</label>
								<input
									id={key + "-input"}
									key={key + "-input"}
									required={formItems[key].required}
									type={formItems[key].type}
									step={formItems[key].type === "number" ? formItems[key].step || "any" : undefined}
									disabled={formItems[key].disabled}
									defaultValue={
										formItems[key].type === "date" && formItems[key].value
											? formItems[key].value.split("T")[0] // Extract the date part
											: formItems[key].value
									}
									onKeyDown={formItems[key].type === "number" ? handleNumberInput : undefined}
									onChange={formItems[key].type === "text" ? handleTextInput : undefined}
								/>
							</div>
						);
						break;
					}
				}
				items.push(input);
			}
		});
		return items;
	};


	useEffect(() => {

		let ddlList: string[] = [];
		let localValue:any = {};
		let formItems = data.test;
		Object.keys(formItems).forEach((key) => {
			if (["select", "multiselect"].indexOf(formItems[key].type) > -1) {
				if (formItems[key].url != "localdata"){
					ddlList.push(formItems[key].url)
				}
				else {
					localValue[key] = formItems[key].url
				}
				
			}
		});

		HelperService.getDropdown(ddlList).then((response: any) => {
			// const result = {
			// 	...localValue,
			// 	...response.data
			// };
			setInfo(response.data);
			// let st: string = "";
			// let formItems = data.test;
			// Object.keys(formItems).forEach((key) => {
			// 	if (formItems[key].type == "multiselect") {
			// 		let seleValue: any = [];
			// 		if (formItems[key].value != undefined) {
			// 			response.data.role.map((element: any) => {
			// 				formItems[key].value.map((item: any) => {
			// 					if (element["id"] == item || element["name"] == item) {
			// 						seleValue.push(element);
			// 						if (st != "") {
			// 							st = st + ","
			// 						}
			// 						st = st + element.id;
			// 					}
			// 				});
			// 			})
			// 		}

			// 		setSelectedOptions(seleValue);
			// 		setSelectedId(st);
			// 	}

			// });
			setReady(true);
		})
			.catch((error: any) => {
				console.log(error);
			});

	}, [data]);




	return (
		ready ? (
			<form key='formtUpdate-0000' id="forms1" onSubmit={data.handleSubmit}>
				<h3 key='header-0000'>{data.title}</h3>
				{loadDom()}
				{data.code != "new" ? (
					<button className="theme-button" key="update-button" type="submit">Update</button>
				) : (
					<button key="add-button" className="theme-button" type="submit">Add</button>
				)}
			</form>
		) : (
			<Loader></Loader>
		)
	);
}

export default FormGenerator;
