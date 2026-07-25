import { useState, useEffect } from "react";
import {
  GetApartments,
  CreateApartment,
  UpdateApartment,
  DeleteApartment,
} from "../apartments/API/ApartmentsService";

import PageHeader from "./components/PageHeader";
import SearchBar from "./components/SearchBar";
import ApartmentsTable from "./components/ApartmentsTable";
import ApartmentModal from "./components/ApartmentModal";

// apartments.jsx
// Kani waa "container" kaliya - halkan ayaa lagu haystaa dhammaan
// state-ka, xogta laga soo qaato server-ka, iyo shaqooyinka
// (create / edit / delete). Component-yada hoose (PageHeader,
// SearchBar, ApartmentsTable, ApartmentModal) waxay kaliya u
// baahan yihiin props - midkoodna gudahiisa ma qabto xog ama
// business logic gaar ah.

function Apartment() {
  const [apartments, setApartments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // State-yada maamula Modal-ka
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingApartment, setEditingApartment] = useState(null);

  // isEditing waa hal boolean oo la soo saaray editingApartment -
  // haddii uu jiro editingApartment (mid la doortay in la beddelo)
  // markaa waa Edit modal, haddii kale waa Create modal.
  const isEditing = Boolean(editingApartment);

  // State-yada maamula Inputs-ka Foomka
  // Fiiro gaar ah: `floor` halkan waa floorId-ga (Floor entity-ga
  // id-giisa), maahan lambarka floor-ka ee la muujiyo (apt.floor.floor).
  const [unit, setUnit] = useState("");
  const [floor, setFloor] = useState("1");
  const [rent, setRent] = useState("");
  const [status, setStatus] = useState("Vacant");
  const [bedrooms, setBedrooms] = useState("1");

  // Soo qaad apartments-ka server-ka marka page-ku markii hore soo shaqeeyo
  const loadApartments = async () => {
    try {
      setLoading(true);
      const data = await GetApartments();
      setApartments(data);
      setError(null);
    } catch (err) {
      setError("Failed to load apartments");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadApartments();
  }, []);

  // Nadiifi foomka una diyaari state-ka default-ka ah
  const resetForm = () => {
    setUnit("");
    setFloor("1");
    setRent("");
    setStatus("Vacant");
    setBedrooms("1");
    setEditingApartment(null);
  };

  const handleAddNewClick = () => {
    resetForm();
    setIsModalOpen(true);
  };

  // Hal submit handler oo u adeega labada xaalad (Create iyo Edit),
  // isagoo ku tiirsan isEditing si uu u ogaado waxa uu qabanayo.
  // Payload-ka waa in uu la mid noqdaa ApartmentRequest DTO-ga backend-ka:
  // { unit, floorId, type, status, rent }
  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      unit: Number(unit),
      floorId: Number(floor),
      type: `${bedrooms} bed`,
      status,
      rent: rent,
    };

    console.log("Submitting apartment payload:", payload);
    try {
      if (isEditing) {
        // WAX KA BEDDEL (EDIT ACTION)
        await UpdateApartment(editingApartment.id, payload);
      } else {
        // ABUURISTA SHAYGA CUSUB (CREATE ACTION)
        await CreateApartment(payload);
      }

      await loadApartments(); // dib u soo qaad liiska si uu la socodo server-ka
      resetForm();
      setIsModalOpen(false);
    } catch (err) {
      setError(isEditing ? "Failed to update apartment" : "Failed to create apartment");
    }
  };

  const handleEditClick = (apt) => {
    setEditingApartment(apt);
    setUnit(apt.unit);
    setFloor(apt.floor?.id ?? "");
    setRent(apt.rent.toString());
    setStatus(apt.status);
    setBedrooms(apt.type?.split(" ")[0] || "1");
    setIsModalOpen(true);
  };

  const handleDeleteClick = async (id) => {
    if (window.confirm("Are you sure you want to delete this apartment?")) {
      try {
        await DeleteApartment(id);
        await loadApartments();
      } catch (err) {
        setError("Failed to delete apartment");
      }
    }
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-700 font-sans relative">
      <div className="p-8 max-w-7xl mx-auto">
        <PageHeader onAddClick={handleAddNewClick} />

        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
          <SearchBar />

          {error && (
            <p className="text-sm text-red-500 mb-4">{error}</p>
          )}

          {loading ? (
            <p className="text-sm text-slate-400 py-8 text-center">Loading apartments...</p>
          ) : (
            <ApartmentsTable
              apartments={apartments}
              onEdit={handleEditClick}
              onDelete={handleDeleteClick}
            />
          )}
        </div>
      </div>

      <ApartmentModal
        isOpen={isModalOpen}
        isEditing={isEditing}
        editingApartment={editingApartment}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleSubmit}
        formValues={{
          unit,
          setUnit,
          floor,
          setFloor,
          bedrooms,
          setBedrooms,
          rent,
          setRent,
          status,
          setStatus,
        }}
      />
    </div>
  );
}

export default Apartment;
