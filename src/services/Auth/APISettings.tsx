import type  { AxiosInstance } from 'axios';
import axios from 'axios';
import { serviceUrl } from '../../models/Helper/ConfigConstants';

const baseUrl = serviceUrl;


const apiClient: AxiosInstance = axios.create({
    baseURL: baseUrl,
    headers: {
        'Access-Control-Allow-Origin': '*',
        'Content-type': 'application/json',
    },  
});

export default apiClient;
