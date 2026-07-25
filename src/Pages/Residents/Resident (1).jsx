import { useCallback, useEffect, useMemo, useState } from "react";
import {
  getResidents,
  createResident,
  updateResident,
  deleteResident,
} from "./api/residentsApi";

const emptyForm = { name: "", contact: "", unitId: "", moveInDate: "", status: "Active" };

function todayFormatted() {
  const d = new Date();
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${mm}-${dd}`; // yyyy-MM-dd — sida caadiga ah loo diro backend (LocalDate)
}

function initials(name) {
  return (name || "")
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join("");
}

function SearchIcon() {
  return (
    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="8"></circle>
      <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
    </svg>
  );
}
function ContactIcon() {
  return (
    <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 6c0-1.1-.9-2-2-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6Z"></path>
      <path d="m22 6-10 7L2 6"></path>
    </svg>
  );
}
function EditIcon() {
  return (
    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
      <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4Z"></path>
    </svg>
  );
}
function TrashIcon() {
  return (
    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="3 6 5 6 21 6"></polyline>
      <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"></path>
      <path d="M10 11v6"></path>
      <path d="M14 11v6"></path>
      <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"></path>
    </svg>
  );
}
function ChevronDown() {
  return (
    <svg className="h-3 w-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="6 9 12 15 18 9"></polyline>
    </svg>
  );
}
function PersonAddIcon() {
  return (
    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
      <circle cx="8.5" cy="7" r="4"></circle>
      <line x1="20" y1="8" x2="20" y2="14"></line>
      <line x1="17" y1="11" x2="23" y2="11"></line>
    </svg>
  );
}
function CloseIcon() {
  return (
    <svg className="h-4.5 w-4.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="18" y1="6" x2="6" y2="18"></line>
      <line x1="6" y1="6" x2="18" y2="18"></line>
    </svg>
  );
}
function SpinnerIcon() {
  return (
    <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none">
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"></path>
    </svg>
  );
}

const inputClass =
  "w-full rounded-lg border border-gray-200 px-3.5 py-2.5 text-sm text-gray-900 placeholder-gray-400 outline-none focus:border-gray-900";
const inputErrorClass =
  "w-full rounded-lg border border-red-400 px-3.5 py-2.5 text-sm text-gray-900 placeholder-gray-400 outline-none focus:border-red-500";

function ResidentModal({ mode, initial, isSubmitting, submitError, onCancel, onSubmit }) {
  const [form, setForm] = useState(initial);
  const [errors, setErrors] = useState({});
  const isAdd = mode === "add";

  function update(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: null }));
  }

  function validate() {
    const next = {};
    if (!form.name.trim()) next.name = "Full name is required";
    if (!form.contact.trim()) next.contact = "Contact (email or phone) is required";
    if (!form.unitId || Number.isNaN(Number(form.unitId))) next.unitId = "Unit ID must be a number";
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function handleSubmit() {
    if (!validate()) return;
    onSubmit(form);
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-6"
      onMouseDown={(e) => e.target === e.currentTarget && !isSubmitting && onCancel()}
    >
      <div className="w-full max-w-lg rounded-2xl bg-white p-8 shadow-2xl">
        <div className="mb-6 flex items-start justify-between">
          <h2 className="text-2xl font-semibold tracking-tight text-gray-900">
            {isAdd ? "Add New Resident" : "Edit Resident"}
          </h2>
          <button
            onClick={onCancel}
            disabled={isSubmitting}
            className="rounded-lg p-1.5 text-gray-400 hover:bg-gray-100 hover:text-gray-700 disabled:opacity-40"
            aria-label="Close"
          >
            <CloseIcon />
          </button>
        </div>

        {submitError && (
          <div className="mb-5 rounded-lg border border-rose-100 bg-rose-50 px-3.5 py-2.5 text-sm text-rose-700">
            {submitError}
          </div>
        )}

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label className="mb-1.5 block text-sm font-semibold text-gray-900">Full Name</label>
            <input
              type="text"
              placeholder="e.g. John Doe"
              value={form.name}
              className={errors.name ? inputErrorClass : inputClass}
              onChange={(e) => update("name", e.target.value)}
            />
            {errors.name && <span className="mt-1 block text-xs text-red-500">{errors.name}</span>}
          </div>

          <div className="sm:col-span-2">
            <label className="mb-1.5 block text-sm font-semibold text-gray-900">Contact</label>
            <input
              type="text"
              placeholder="Email or phone number"
              value={form.contact}
              className={errors.contact ? inputErrorClass : inputClass}
              onChange={(e) => update("contact", e.target.value)}
            />
            {errors.contact && <span className="mt-1 block text-xs text-red-500">{errors.contact}</span>}
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-semibold text-gray-900">Unit ID</label>
            <input
              type="number"
              placeholder="e.g. 101"
              value={form.unitId}
              className={errors.unitId ? inputErrorClass : inputClass}
              onChange={(e) => update("unitId", e.target.value)}
            />
            {errors.unitId && <span className="mt-1 block text-xs text-red-500">{errors.unitId}</span>}
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-semibold text-gray-900">Move In Date</label>
            <input
              type="date"
              value={form.moveInDate}
              className={inputClass}
              onChange={(e) => update("moveInDate", e.target.value)}
            />
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-semibold text-gray-900">Status</label>
            <select
              value={form.status}
              className={inputClass}
              onChange={(e) => update("status", e.target.value)}
            >
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>
          </div>
        </div>

        <div className="mt-7 flex justify-end gap-3">
          <button
            className="rounded-lg px-4 py-2.5 text-sm font-semibold text-gray-900 hover:bg-gray-100 disabled:opacity-40"
            onClick={onCancel}
            disabled={isSubmitting}
          >
            Cancel
          </button>
          <button
            className="flex items-center gap-2 rounded-lg bg-gray-900 px-4 py-2.5 text-sm font-semibold text-white hover:opacity-90 disabled:opacity-60"
            onClick={handleSubmit}
            disabled={isSubmitting}
          >
            {isSubmitting && <SpinnerIcon />}
            {isAdd ? "Add Resident" : "Save Changes"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default function Resident() {
  const [residents, setResidents] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(false);
  const [error, setError] = useState(null);

  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("Active");

  const [modal, setModal] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(null);

  const [deletingId, setDeletingId] = useState(null);

  // READ — fetch function la dib-u-isticmaali karo (refetch kadib create/update/delete)
  const fetchResidents = useCallback(async () => {
    setIsLoading(true);
    setIsError(false);
    setError(null);
    try {
      const data = await getResidents();
      console.log("Fetched residents:", data);
      setResidents(data);
    } catch (err) {
      setIsError(true);
      setError(err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchResidents();
  }, [fetchResidents]);

  // const filtered = useMemo(() => {
  //   return residents.filter((r) => {
  //     const matchesQuery =
  //       (r.name || "").toLowerCase().includes(query.toLowerCase()) ||
  //       (r.contact || "").toLowerCase().includes(query.toLowerCase());
  //     const matchesStatus = statusFilter === "All" || r.status === statusFilter;
  //     return matchesQuery && matchesStatus;
  //   });
  // }, [residents, query, statusFilter]);

  function openAdd() {
    setSubmitError(null);
    setModal({ mode: "add", initial: { ...emptyForm, moveInDate: todayFormatted() } });
  }

  function openEdit(resident) {
    setSubmitError(null);
    setModal({
      mode: "edit",
      resident,
      initial: {
        name: resident.name,
        contact: resident.contact,
        unitId: resident.unitId ?? "",
        moveInDate: resident.moveInDate || "",
        status: resident.status,
      },
    });
  }

  function closeModal() {
    if (isSubmitting) return;
    setModal(null);
  }

  // CREATE / UPDATE
  async function handleSubmit(form) {
    setIsSubmitting(true);
    setSubmitError(null);
    try {
      if (modal.mode === "add") {
        await createResident(form);
      } else {
        await updateResident(modal.resident.id, form);
      }
      setModal(null);
      await fetchResidents(); // refetch — si loo hubo table-ku uu tusayo xogta ugu dambeysay
    } catch (err) {
      setSubmitError(
        err?.response?.data?.message || "Something went wrong. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  // DELETE
  async function handleDelete(id) {
    setDeletingId(id);
    setIsError(false);
    try {
      await deleteResident(id);
      await fetchResidents();
    } catch (err) {
      setIsError(true);
      setError(err);
    } finally {
      setDeletingId(null);
    }
  }

  return (
    <div className="mx-auto w-full px-6 py-10">
      <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-gray-900">Residents</h1>
          <p className="mt-1 text-gray-500">Directory of current tenants</p>
        </div>
        <button
          className="flex items-center gap-2 rounded-lg bg-gray-900 px-4 py-3 text-sm font-semibold text-white hover:opacity-90"
          onClick={openAdd}
        >
          <PersonAddIcon /> Add Resident
        </button>
      </div>

      {isError && (
        <div className="mb-4 rounded-lg border border-rose-100 bg-rose-50 px-4 py-3 text-sm text-rose-700">
          Khalad ayaa dhacay: {error?.response?.data?.message || error?.message || "Server error"}
          <button
            className="ml-3 font-semibold underline underline-offset-2"
            onClick={fetchResidents}
          >
            Isku day mar kale
          </button>
        </div>
      )}

      <div className="rounded-2xl border border-gray-200 bg-white">
        <div className="flex flex-wrap items-center justify-between gap-3 p-5">
          <div className="relative w-full max-w-sm">
            <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400">
              <SearchIcon />
            </span>
            <input
              type="text"
              placeholder="Search name or contact..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full rounded-lg border border-gray-200 bg-gray-50 py-2.5 pl-10 pr-3.5 text-sm outline-none focus:border-gray-900 focus:bg-white"
            />
          </div>
          <button
            className="flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-3.5 py-2.5 text-sm font-semibold text-gray-900 hover:bg-gray-50"
            onClick={() => setStatusFilter((prev) => (prev === "Active" ? "All" : "Active"))}
          >
            Status: {statusFilter}
            <ChevronDown />
          </button>
        </div>

        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="border-t border-gray-200">
              <th className="px-6  text-left py-1 text-xs font-bold uppercase  text-gray-400">Name</th>
              <th className="px-6 py-1 text-left text-xs font-bold uppercase tracking-wide text-gray-400">Contact</th>
              <th className="px-6 py-1 text-left text-xs font-bold uppercase tracking-wide text-gray-400">Unit</th>
              <th className="px-6 py-1 text-left text-xs font-bold uppercase tracking-wide text-gray-400">Move In Date</th>
              <th className="px-6 py-1 text-left text-xs font-bold uppercase tracking-wide text-gray-400">Status</th>
              <th className="px-6 py-1 text-left text-xs font-bold uppercase tracking-wide text-gray-400">Actions</th>
            </tr>
          </thead>
          <tbody>
            {isLoading ? (
              <tr>
                <td colSpan={6} className="px-6 py-14 text-center text-gray-500">
                  <div className="flex items-center justify-center gap-2">
                    <SpinnerIcon /> Loading residents...
                  </div>
                </td>
              </tr>
            ) : (
              residents.map((r) => (
                <tr key={r.id} className="border-t border-gray-200 hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3 font-semibold text-gray-900">
                      <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-violet-100 text-sm font-bold text-violet-600">
                        {initials(r.name)}
                      </div>
                      {r.name}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-1.5 text-gray-700">
                      <ContactIcon /> {r.contact}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-gray-700">Unit {r.unit.unit}</td>
                  <td className="px-6 py-4 text-gray-700">{r.moveInDate}</td>
                  <td className="px-6 py-4">
                    <span
                      className={
                        "inline-block rounded-full px-3 py-1 text-xs font-bold " +
                        (r.status === "Active"
                          ? "bg-green-50 text-green-600"
                          : "bg-red-50 text-red-500")
                      }
                    >
                      {r.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex gap-2">
                      <button
                        className="rounded-lg p-2 text-gray-400 hover:bg-gray-100 hover:text-gray-900"
                        title="Edit"
                        onClick={() => openEdit(r)}
                      >
                        <EditIcon />
                      </button>
                      <button
                        className="rounded-lg p-2 text-gray-400 hover:bg-red-50 hover:text-red-500 disabled:opacity-40"
                        title="Delete"
                        onClick={() => handleDelete(r.id)}
                        disabled={deletingId === r.id}
                      >
                        {deletingId === r.id ? <SpinnerIcon /> : <TrashIcon />}
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>

        {/* {!isLoading && filtered.length === 0 && (
          <div className="p-14 text-center text-gray-500">No residents match your search.</div>
        )} */}
      </div>

      {modal && (
        <ResidentModal
          mode={modal.mode}
          initial={modal.initial}
          isSubmitting={isSubmitting}
          submitError={submitError}
          onCancel={closeModal}
          onSubmit={handleSubmit}
        />
      )}
    </div>
  );
}
