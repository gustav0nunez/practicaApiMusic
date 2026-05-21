import axios from "axios";

export const axiosConfig = axios.create({
 baseURL: 'http://ws.audioscrobbler.com/2.0/'

});
