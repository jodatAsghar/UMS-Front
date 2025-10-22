
import FileUpload from "../../models/Helper/FileUpload";
import http from '../Auth/APISettings';
import AuthBase from '../Auth/AuthBase';


class UploadService extends AuthBase {
	constructor() {
		super();
	}


	uploadAvatar(data: any) {
		const config = {
			headers: {
				"Content-Type": "multipart/form-data",
			},
		};
		return this.HTTP.post("/helper/avatar", data, config);
	}


	uploadRequestAttachment(data: any) {
		const config = {
			headers: {
				"Content-Type": "multipart/form-data",
			},
		};
		return this.HTTP.post("/helper/attachment", data, config);
	}


	serviceRequestFormWithFile(data: any) {
		const config = {
			headers: {
				"Content-Type": "multipart/form-data",
			},
		};
		return this.HTTP.post("/ser/request/questions", data , config);
	}

	serviceRequestForm(data: any) {
		const config = {
			headers: {
				"Content-Type": "multipart/form-data",
			},
		};
		return this.HTTP.post("/ser/request/questions", data ,config);
	}


}
export default new UploadService();