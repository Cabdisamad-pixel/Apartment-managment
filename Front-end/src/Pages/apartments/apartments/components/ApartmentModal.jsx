import ApartmentForm from "./ApartmentForm";

// ApartmentModal.jsx
// Hawshiisa gaarka ah: overlay-ka + kaararka modal-ka, iyo go'aaminta
// cinwaanka ("Add New Apartment" ama "Edit Apartment X") isagoo ku
// tiirsan `isEditing`. Waa halkan oo kaliya lagu ogyahay in
// isEditing = true macnaheedu yahay "waa modal-ka Edit-ka",
// isEditing = false macnaheedu yahay "waa modal-ka abuurista (Create)".
//
// Modal-ku isaga qudhiisu foomka ma qorto - wuxuu u dhiibaa
// ApartmentForm dhammaan xogta iyo handlers-ka loo baahan yahay.

function ApartmentModal({
  isOpen,
  isEditing,
  editingApartment,
  onClose,
  onSubmit,
  formValues,
}) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm flex justify-center items-center z-50">
      <div className="bg-white rounded-2xl w-full max-w-lg p-6 shadow-xl border border-slate-100 relative mx-4">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-lg font-bold text-slate-800">
            {isEditing ? `Edit Apartment ${editingApartment?.unit}` : "Add New Apartment"}
          </h3>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600 text-xl font-medium"
          >
            &times;
          </button>
        </div>

        <ApartmentForm
          {...formValues}
          isEditing={isEditing}
          onSubmit={onSubmit}
          onCancel={onClose}
        />
      </div>
    </div>
  );
}

export default ApartmentModal;
