import http from '../Auth/APISettings';
import AuthBase from '../Auth/AuthBase';



class HelperService extends AuthBase {

  apiPath: string = "/helper";


  async getDropdown(data: any) {
    return await this.HTTP.post(this.apiPath + "/dropdown", data);
  }

  async getSubCategories(id: any) {
    return await this.HTTP.get("/mfd/subinfo/" + id);
  }

  async getDashboardFacility(id:string) {
    return await this.HTTP.get("/dashboard/facilities/"+id);
  }

  async getDashboardRequest() {
    return await this.HTTP.get("/dashboard/requests");
  }

  async getQRCode(id: any) {
    return await this.HTTP.get(this.apiPath + "/qrcode/" + id);
  }

}


export default new HelperService();
