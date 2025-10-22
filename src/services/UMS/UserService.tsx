import http from '../Auth/APISettings';
import AuthBase from '../Auth/AuthBase';

class UserService extends AuthBase{

    apiPath:string = "/ums/user"; 

    async login(data: any) {
        return http.post('/auth/login', data);
    }

    async  getall(params:any){
        return this.HTTP.get(`${this.apiPath}/paged?${params.toString()}`);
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
	
	

    // async sendResetPasswordLink(restRequest: any) {
    //     return http.post('/auth/reset/email/validation', restRequest);
    // }

    // async validateResetToken(token: string) {
    //     return http.get('/auth/reset/token/validation/' + token);
    // }

    // async resetPassword(resetPasswordRequest: any) {
    //     return http.post('/auth/reset/password', resetPasswordRequest);
    // }

    // async setDefualtPassword(data: any) {
    //     return http.post('/auth/reset/password/default', data);
    // }

    // async updatePassword(data: any) {
    //     return http.post('/auth/update/password',data);
    // }
}


export default new UserService();
