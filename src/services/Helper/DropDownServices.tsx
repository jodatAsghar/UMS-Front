import http from '../Auth/APISettings';
import AuthBase from '../Auth/AuthBase';


class DropDownServices extends AuthBase {

	constructor() {
		super();
	}

    //List of Departments
	async getDepartment() {
		return await this.HTTP.get("/ITCDepartment");
	}
    // List of Organization
	async getOrganziation() {
		return await this.HTTP.get("/ITCEmployees");
	}

    // List of Projects
    async getProjects() {
		return await this.HTTP.get("/ITCEmployees");
	}

    // List of Levels
    async getLevels(){
        return await this.HTTP.get("/ITCEmployees");
    }

	async getCompetancy(){
        return await this.HTTP.get("/ITCCompetancy");
    }

}
export default  new DropDownServices();