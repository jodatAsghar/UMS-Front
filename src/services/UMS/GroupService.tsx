import http from '../Auth/APISettings';
import AuthBase from '../Auth/AuthBase';
class GroupService extends AuthBase{

    apiPath:string = "/ums/group"; 

    async  getall(params:any){
        return this.HTTP.get(`${this.apiPath}/paged?${params.toString()}`);
    }

    async  fetchAll(){
        return this.HTTP.get(this.apiPath);
    }

    async insert(data:any) {
		return await this.HTTP.post(this.apiPath ,data);
	}

	async delete(id:any) {
		return await this.HTTP.delete(this.apiPath+"/"+id);
	}

	async update(id:any,data:any) {
		return await this.HTTP.put(this.apiPath+"/"+id,data);
	}

    async getById(id:any) {
		return await this.HTTP.get(this.apiPath+"/"+id);
	}
	

}


export default new GroupService();
