import http from '../Auth/APISettings';
import AuthBase from '../Auth/AuthBase';




class FragmentService extends AuthBase{

    apiPath:string = "/fragment";


    async getCategores(modelId:any) {
        return await this.HTTP.get(this.apiPath +`/categoryList/${modelId}`);
    }

    async getCategoriesValue(modelId:any) {
        return await this.HTTP.get(this.apiPath +`/categories/${modelId}`);
    }

     async getAssetRelatedData(modelId:any) {
        return await this.HTTP.get(`/asset/getbybim/${modelId}`);
    }


    


}


export default new FragmentService();
