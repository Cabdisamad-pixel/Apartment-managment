
import { useEffect, useState } from 'react';

import PageTitle from '../../Pages/Billing/PageTitle';
import StatCard from '../../Pages/Billing/StatCard';
import SearchInvoice from '../../Pages/Billing/SearchInvoice';
import InvoiceTable from '../../Pages/Billing/InvoiceTable';
import InvoiceModal from '../../Pages/Billing/InvoiceModal';

import billingService from '../Billing/api/services/billingService';


function Billing() {
  const [invoices, setInvoices] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [searchText, setSearchText] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  // READ — soo qaad invoice-yada backend-ka markii component-ku markiiba shaqo bilaabo
  useEffect(() => {
    fetchInvoices();
  }, []);

  async function fetchInvoices() {
    try {
      setIsLoading(true);
      setError(null);

      const data = await billingService.getInvoices();
      setInvoices(data);
    } catch (err) {
      console.error('Failed to fetch invoices:', err);
      setError('Xogta invoice-yada lama soo gelin karin. Fadlan isku day mar kale.');
    } finally {
      setIsLoading(false);
    }
  }

  function getInvoiceStatus(dueDate) {
    const today = new Date();
    const selectedDate = new Date(dueDate);

    if (selectedDate < today) {
      return 'Overdue';
    }

    return 'Unpaid';
  }

  // CREATE — samee invoice cusub oo backend-ka la gudbiyo
  async function createInvoice(newInvoice) {
    const invoicePayload = {
      residentId: parseInt(newInvoice.resident),
      description: newInvoice.description,
      dueDate: newInvoice.dueDate,
      amount: parseFloat(newInvoice.amount),
      status: getInvoiceStatus(newInvoice.dueDate),
    };

    try {
      console.log('Creating invoice with payload:', invoicePayload);
      const createdInvoice = await billingService.createInvoice(invoicePayload);

      setInvoices((currentInvoices) => [createdInvoice, ...currentInvoices]);
      setShowModal(false);
    } catch (err) {
      console.error('Failed to create invoice:', err);
      alert('Invoice-ka lama abuuri karin. Fadlan isku day mar kale.');
    }
  }

  // UPDATE — beddel status-ka invoice-ka una dir backend-ka
  async function markAsPaid(id) {
    console.log('Marking invoice as paid with ID:', id);
  const invoice = invoices.find((inv) => inv.billingId === id);
  console.log('Found invoice:', invoice);
  if (!invoice) return;
  // console.log('after return')

  const payload = {
    residentId: invoice.resident.id, // fiiri magaca field-ka sax ah ee JSON response-ka Resident (tusaale: residentId ama id)
    description: invoice.description,
    dueDate: invoice.dueDate,
    amount: invoice.amount,
    status: 'Paid',
  };

  console.log('Payload for update:', payload);

  try {
    const updatedInvoice = await billingService.updateInvoice(id, payload);

    setInvoices((current) =>
      current.map((inv) => (inv.billingId === id ? { ...inv, ...updatedInvoice } : inv))
    );
  } catch (err) {
    const backendMessage =
      err.response?.data?.message ||
      Object.values(err.response?.data?.fieldErrors || {}).join(', ') ||
      'Failed to update invoice.';
    console.error('Failed to update invoice:', backendMessage);
    alert(backendMessage);
  }
}

  // DELETE — tirtir invoice-ka backend-ka, kadibna state-ka local-ka
  async function deleteInvoice(id) {
  try {
    await billingService.deleteInvoice(id);

    setInvoices((currentInvoices) =>
      currentInvoices.filter((invoice) => invoice.billingId !== id)
    );
  } catch (err) {
    console.error('Failed to delete invoice:', err);
    alert('Invoice-ka lama tirtiri karin. Fadlan isku day mar kale.');
  }
}

const filteredInvoices = invoices.filter((invoice) => {
  const text = searchText.toLowerCase();

  return (
    invoice.resident.name.toLowerCase().includes(text) ||
    invoice.description.toLowerCase().includes(text) ||
    String(invoice.billingId).includes(text)
  );
});

  const collectedAmount = invoices
    .filter((invoice) => invoice.status === 'Paid')
    .reduce((total, invoice) => total + invoice.amount, 0);

  const pendingAmount = invoices
    .filter((invoice) => invoice.status === 'Unpaid')
    .reduce((total, invoice) => total + invoice.amount, 0);

  const overdueAmount = invoices
    .filter((invoice) => invoice.status === 'Overdue')
    .reduce((total, invoice) => total + invoice.amount, 0);

  return (

    <div>
        <section className="p-5 md:p-8">
          <PageTitle onOpenModal={() => setShowModal(true)} />

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            <StatCard
              title="Collected this month"
              amount={collectedAmount}
              icon="✓"
              color="bg-emerald-100 text-emerald-600"
            />
            <StatCard
              title="Pending Payments"
              amount={pendingAmount}
              icon="▣"
              color="bg-yellow-100 text-yellow-600"
            />
            <StatCard
              title="Overdue"
              amount={overdueAmount}
              icon="!"
              color="bg-rose-100 text-rose-600"
            />
          </div>

          <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm md:p-5">
            <div className="mb-5 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <h2 className="text-xl font-bold text-slate-900">Recent Invoices</h2>
              <SearchInvoice searchText={searchText} setSearchText={setSearchText} />
            </div>

            {error && (
              <div className="mb-4 rounded-xl bg-rose-50 px-4 py-3 text-sm font-medium text-rose-700">
                {error}
              </div>
            )}

            {isLoading ? (
              <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-slate-500">
                Loading invoices...
              </div>
            ) : (
              <InvoiceTable
                invoices={filteredInvoices}
                onMarkPaid={markAsPaid}
                onDeleteInvoice={deleteInvoice}
              />
            )}
          </div>
        </section>

      {showModal && (
        <InvoiceModal
          onClose={() => setShowModal(false)}
          onCreateInvoice={createInvoice}
        />
      )} 
    </div>
  );
}

export default Billing;
