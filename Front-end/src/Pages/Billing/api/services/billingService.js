import axiosInstance from '../../../../API/axiosInstance';

// READ — soo qaad dhammaan invoice-yada
export async function getInvoices() {
  const response = await axiosInstance.get('/billings');
  return response.data;
}

// READ — soo qaad hal invoice oo id gaar ah leh
export async function getInvoiceById(id) {
  const response = await axiosInstance.get(`/billings/${id}`);
  return response.data;
}

// CREATE — samee invoice cusub
export async function createInvoice(invoiceData) {
  const response = await axiosInstance.post('/billings', invoiceData);
  return response.data;
}

// UPDATE — cusboonaysii invoice jira
// Waxaa loo isticmaalaa sidoo kale marka "Mark as Paid" la riixo (status = 'Paid')
export async function updateInvoice(id, updatedFields) {
  const response = await axiosInstance.put(`/billings/${id}`, updatedFields);
  return response.data;
}

// DELETE — tirtir invoice
export async function deleteInvoice(id) {
  const response = await axiosInstance.delete(`/billings/${id}`);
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