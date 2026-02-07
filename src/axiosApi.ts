import axios from "axios";

const axiosApi = axios.create({
    baseURL: 'https://alina-js-30-test-default-rtdb.europe-west1.firebasedatabase.app/',
});

export default axiosApi;