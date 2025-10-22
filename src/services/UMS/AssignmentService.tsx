import http from '../Auth/APISettings';
import AuthBase from '../Auth/AuthBase';
class AssignmentService extends AuthBase {

  // apiPath:string = "/ums/permission"; 

  async getByGroupId(id: any) {
    return await this.HTTP.get("/ums/permission/permissions/" + id);
  }
  async assignPermissionToGroup(data:any) {
    return await this.HTTP.post("/ums/permission/permissions" ,data);
  }
  async getByUserId(id: any) {
    return await this.HTTP.get("/ums/group/user/" + id);
  }
  async assignGroupToUser(data:any) {
    return await this.HTTP.post("/ums/group/user" ,data);
  }

}


export default new AssignmentService();
