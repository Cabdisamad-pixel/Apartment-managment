import { useState, useMemo, useEffect } from "react";

import RequestsPageHeader from "./components/RequestsPageHeader";
import ServiceRequestCard from "./components/ServiceRequestCard";
import QuickActionsPanel from "./components/QuickActionsPanel";
import FiltersPanel from "./components/FiltersPanel";
import RequestModal from "./components/RequestModal";
import {
  getServiceRequests,
  createServiceRequest,
  updateServiceRequest,
  deleteServiceRequest,
} from "./API/serviceRequestApi";

// ServiceRequests.jsx
// Kani waa "container" kaliya - halkan ayaa lagu haystaa dhammaan
// state-ka iyo shaqooyinka (create / edit / delete / filter).
// Component-yada hoose kaliya u baahan yihiin props - midkoodna
// gudahiisa ma qabto xog ama business logic gaar ah.
//
// Xogta hadda waxaa laga soo qaataa backend-ka (axios), lagama
// isticmaalayo `initialRequests` mustaqbalka - kaliya waxaa loo
// isticmaalaa GET/POST/PUT/DELETE ee /api/services.

function ServiceRequests() {
  const [requests, setRequests] = useState([]);
  const [statusFilter, setStatusFilter] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // State-yada maamula Modal-ka
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingRequest, setEditingRequest] = useState(null);
  const isEditing = Boolean(editingRequest);

  // State-yada maamula Inputs-ka Foomka
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [unit, setUnit] = useState();
  const [category, setCategory] = useState("");
  const [priority, setPriority] = useState("MEDIUM");
  const [status, setStatus] = useState("Pending");

  // Soo qaad dhammaan service requests-ka marka component-ku markii ugu
  // horeysa la rendero (mount).
  useEffect(() => {
    fetchRequests();
  }, []);

  const fetchRequests = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getServiceRequests();
      console.log("Fetched service requests:", data);
      setRequests(data);
    } catch (err) {
      setError("Failed to load service requests.");
    } finally {
      setLoading(false);
    }
  };

  const filteredRequests = useMemo(() => {
    if (statusFilter === "All") return requests;
    return requests.filter((r) => r.status === statusFilter);
  }, [requests, statusFilter]);

  const resetForm = () => {
    setTitle("");
    setDescription("");
    setUnit("");
    setCategory("");
    setPriority("MEDIUM");
    setStatus("Pending");
    setEditingRequest(null);
  };

  const handleCreateClick = () => {
    resetForm();
    setIsModalOpen(true);
  };

  // "Schedule Maintenance" wuxuu furaa isla modal-ka Create, isagoo
  // horay ugu buuxiyay category-ga "Maintenance" si loo fududeeyo.
  const handleScheduleClick = () => {
    resetForm();
    setCategory("Maintenance");
    setIsModalOpen(true);
  };

  const handleSubmit = async (e) => {
  e.preventDefault();

  // Hubi in unit uu leeyahay qiime sax ah ka hor inta aan la diri
  const parsedUnit = parseInt(unit);
  if (!unit || isNaN(parsedUnit)) {
    setError("Fadlan dooro Unit-ka.");
    return;
  }

  const requestData = {
    issueTitile: title,
    description,
    unitId: parsedUnit,
    category,
    priority,
    status,
  };

  console.log("Sending requestData:", requestData);

  try {
    if (isEditing) {
      const updated = await updateServiceRequest(editingRequest.id, requestData);
      setRequests((prev) =>
        prev.map((r) => (r.id === editingRequest.id ? updated : r))
      );
    } else {
      const created = await createServiceRequest(requestData);
      setRequests((prev) => [created, ...prev]);
    }

    resetForm();
    setIsModalOpen(false);
  } catch (err) {
    console.error("Submit error:", err.response?.data || err.message);
    setError(isEditing ? "Failed to update service request." : "Failed to create service request.");
  }
};

  const handleEditClick = (request) => {
    console.log("Editing request:", request);
    setEditingRequest(request);
    setTitle(request.issueTitile);
    setDescription(request.description);
    setUnit(parseInt(request.unit.id));
    console.log(request.unit)
    console.log(typeof(request.unit))
    setCategory(request.category);
    setPriority(request.priority);
    setStatus(request.status);
    setIsModalOpen(true);
  };

  const handleDeleteClick = async (id) => {
    if (window.confirm("Are you sure you want to delete this service request?")) {
      try {
        await deleteServiceRequest(id);
        setRequests((prev) => prev.filter((r) => r.id !== id));
      } catch (err) {
        setError("Failed to delete service request.");
      }
    }
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-700 font-sans relative">
      <div className="p-8 max-w-7xl mx-auto">
        <RequestsPageHeader onCreateClick={handleCreateClick} />

        {error && (
          <div className="mb-6 bg-red-50 border border-red-200 text-red-600 rounded-xl px-4 py-3 text-sm">
            {error}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-6 items-start">
          {/* Ticket list */}
          <div className="space-y-6">
            {loading ? (
              <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-10 text-center text-slate-400">
                Loading service requests...
              </div>
            ) : filteredRequests.length === 0 ? (
              <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-10 text-center text-slate-400">
                No service requests found.
              </div>
            ) : (
              filteredRequests.map((request) => (
                <ServiceRequestCard
                  key={request.id}
                  request={request}
                  onEdit={handleEditClick}
                  onDelete={handleDeleteClick}
                />
              ))
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <QuickActionsPanel onScheduleClick={handleScheduleClick} />
            <FiltersPanel statusFilter={statusFilter} onStatusChange={setStatusFilter} />
          </div>
        </div>
      </div>

      <RequestModal
        isOpen={isModalOpen}
        isEditing={isEditing}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleSubmit}
        formValues={{
          title,
          setTitle,
          description,
          setDescription,
          unit,
          setUnit,
          category,
          setCategory,
          priority,
          setPriority,
          status,
          setStatus,
        }}
      />
    </div>
  );
}

export default ServiceRequests;
