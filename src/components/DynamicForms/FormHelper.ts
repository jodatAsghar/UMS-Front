import { FormEvent } from "react";

export class  FormHelper{

    constructor(){

    }

    generateFormJson = (e:FormEvent<HTMLFormElement>) => {

        let fromdata: any = {};

		let formItems: any = e.target;
		for (let index = 0; index < formItems.length; index++) {
			const element = formItems[index];
			let key: any = element.id.split("-")[0];
			let val: any = (element.value == "")? null:element.value;
			if (key != "") {
				fromdata[key] = val;
			}
			if (key == "roleId") {
				fromdata[key] = val.split(",");
			}
		}

        return fromdata;


    }




}