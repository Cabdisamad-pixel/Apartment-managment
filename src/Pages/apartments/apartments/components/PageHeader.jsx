// PageHeader.jsx
// Hawshiisa gaarka ah: breadcrumb-ka, cinwaanka bogga, iyo badhanka
// "+ Add New Apartment". Kaliya wuxuu wici karaa onAddClick marka
// badhanku la riixo, xogta apartment-yada ma taabto.

function PageHeader({ onAddClick }) {
  return (
    <>
      {/* Breadcrumb */}
      <nav className="text-xs text-slate-400 mb-4 space-x-2">
        <span>App</span>
        <span>&gt;</span>
        <span className="text-slate-600 font-medium">Apartments</span>
      </nav>

      {/* Header Title & Add Button */}
      <div className="flex justify-between items-start mb-6">
        <div>
          <h2 className="text-2xl font-bold text-[#0f172a]">Apartments</h2>
          <p className="text-slate-400 text-sm mt-0.5">
            Manage building units and occupancy
          </p>
        </div>
        <button
          onClick={onAddClick}
          className="bg-[#0f172a] text-white text-sm font-medium px-5 py-2.5 rounded-xl shadow-sm hover:bg-slate-800 transition flex items-center space-x-2"
        >
          <span>+</span> <span>Add New Apartment</span>
        </button>
      </div>
    </>
  );
}

export default PageHeader;
