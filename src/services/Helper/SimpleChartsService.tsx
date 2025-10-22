import http from '../Auth/APISettings';
import AuthBase from '../Auth/AuthBase';




class SimpleChartsService extends AuthBase {

  apiPath: string = "/";

  async getRequests(id: any) {
    return await this.HTTP.get(this.apiPath + "maintenance/chart/" + id);
  }


}


export default new SimpleChartsService();
