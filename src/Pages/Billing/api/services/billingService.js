// import axiosInstance from '../axiosInstance';

import axios from "axios";

// const BASE_PATH = '/billings';


const BASE_URL = "http://localhost:8080/api/billings";

// READ — soo qaad dhammaan invoice-yada (GET https://localhost:8080/apartment/api/billing)
export async function getInvoices() {
  const response = await axios.get(BASE_URL);
  return response.data;
}

// READ — soo qaad hal invoice oo id gaar ah leh (GET .../billing/:id)
export async function getInvoiceById(id) {
  const response = await axios.get(`${BASE_URL}/${id}`);
  return response.data;
}

// CREATE — samee invoice cusub (POST .../billing)
export async function createInvoice(invoiceData) {
  const response = await axios.post(BASE_URL, invoiceData);
  return response.data;
}

// UPDATE — cusboonaysii invoice jira (PUT .../billing/:id)
// Waxaa loo isticmaalaa sidoo kale marka "Mark as Paid" la riixo (status = 'Paid')
export async function updateInvoice(id, updatedFields) {
  const response = await axios.put(`${BASE_URL}/${id}`, updatedFields);
  return response.data;
}

// DELETE — tirtir invoice (DELETE .../billing/:id)
export async function deleteInvoice(id) {
  const response = await axios.delete(`${BASE_URL}/${id}`);
  return response.data;
}

const billingService = {
  getInvoices,
  getInvoiceById,
  createInvoice,
  updateInvoice,
  deleteInvoice,
};

export default billingService;
