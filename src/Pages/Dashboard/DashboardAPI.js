import axiosInstance from '../../API/axiosInstance';

// READ — soo qaad dhammaan billings
export async function getAllBillings() {
  const response = await axiosInstance.get('/billings');
  return response.data;
}

export async function getAllApartments() {
  const response = await axiosInstance.get('/apartments');
  return response.data;
}

export async function getAllServices() {
  const response = await axiosInstance.get('/services');
  return response.data;
}

const dashboardAPI = {
  getAllBillings,
  getAllApartments,
  getAllServices,
};

export default dashboardAPI;