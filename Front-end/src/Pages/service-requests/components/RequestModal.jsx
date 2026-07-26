import RequestForm from "./RequestForm";

// RequestModal.jsx
// Hawshiisa gaarka ah: overlay-ka + kaararka modal-ka, iyo go'aaminta
// cinwaanka ("Create Request" ama "Edit Request") isagoo ku tiirsan
// `isEditing`. Modal-ku isaga qudhiisu foomka ma qorto - wuxuu u
// dhiibaa RequestForm dhammaan xogta iyo handlers-ka loo baahan yahay.

function RequestModal({ isOpen, isEditing, onClose, onSubmit, formValues }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm flex justify-center items-center z-50">
      <div className="bg-white rounded-2xl w-full max-w-lg p-6 shadow-xl border border-slate-100 relative mx-4">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-lg font-bold text-slate-800">
            {isEditing ? "Edit Request" : "Create Request"}
          </h3>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600 text-xl font-medium"
          >
            &times;
          </button>
        </div>

        <RequestForm
          {...formValues}
          isEditing={isEditing}
          onSubmit={onSubmit}
          onCancel={onClose}
        />
      </div>
    </div>
  );
}

export default RequestModal;
