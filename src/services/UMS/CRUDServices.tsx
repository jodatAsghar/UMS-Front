import http from '../Auth/APISettings';
import AuthBase from '../Auth/AuthBase';



class CRUDServices extends AuthBase{

    apiPath:string = "";
    
    constructor(props:string){
        super();
        this.apiPath = props
    }

    public async  getall(params:any){
        return this.HTTP.get(`${this.apiPath}/paged?${params.toString()}`);
    }

    async  fetchAll(){
        return this.HTTP.get(this.apiPath);
    }


    public async insert(data:any) {
		return await this.HTTP.post(this.apiPath ,data);
	}

	public async delete(id:any) {
		return await this.HTTP.delete(this.apiPath+"/"+id);
	}

	public async update(id:any,data:any) {
		return await this.HTTP.put(this.apiPath+"/"+id,data);
	}

    public async getById(id:any) {
		return await this.HTTP.get(this.apiPath+"/"+id);
	}
}


export default CRUDServices;
