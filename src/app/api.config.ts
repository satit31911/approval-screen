import axios from 'axios';

export const ApiConfig = {
  getAxiosInstance(name: 'Default') {
    return axios.create({
      baseURL: 'http://localhost:5151',
      timeout: 5000,
      headers: {
        'Content-Type': 'application/json'
      }
    });
  }
};