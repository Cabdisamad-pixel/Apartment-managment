// import axiosInstance from '../axiosInstance';
import axios from 'axios';

const BASE_URL = 'http://localhost:8080/api';

// READ — soo qaad dhammaan billings (GET https://localhost:8080/apartment/api/b
export async function getAllBillings() {
  const response = await axios.get(`${BASE_URL}/billings`);
  return response.data;
}

export async function getAllApartments() {
  const response = await axios.get(`${BASE_URL}/apartments`);
  return response.data;
}

export async function getAllServices() {
  const response = await axios.get(`${BASE_URL}/services`);
  return response.data;
}

const dashboardAPI = {
  getAllBillings,
  getAllApartments,
  getAllServices,
};

export default dashboardAPI;