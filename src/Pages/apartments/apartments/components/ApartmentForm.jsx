// ApartmentForm.jsx
// Hawshiisa gaarka ah: kaliya wuxuu tusaa input-yada foomka
// (Unit, Floor, Bedrooms, Rent, Status) iyo badhamada
// Cancel/Submit. Ma go'aamiyo waa Create mise Edit - kaas waxaa
// go'aamiya `isEditing` oo laga soo diray parent-ka (ApartmentModal),
// halkan waxaa loo isticmaalaa kaliya si loo bedelo qoraalka badhanka.
//
// Dhammaan xogta foomka (values) iyo isbedelka (onChange handlers)
// waxay ka yimaadaan parent-ka - foomkani state gaarkiisa ah ma haysto.
//
// Fiiro gaar ah: `floor` halkan waa Floor ID-ga (id-ga Floor entity-ga
// backend-ka), maahan lambarka floor-ka ee la muujiyo table-ka.

function ApartmentForm({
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
  isEditing,
  onSubmit,
  onCancel,
}) {
  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-slate-500 mb-1">Unit Number</label>
          <input
            type="text"
            placeholder="e.g. 101"
            value={unit}
            onChange={(e) => setUnit(e.target.value)}
            required
            className="w-full border border-slate-200 rounded-xl p-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-slate-100"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-500 mb-1">Floor ID</label>
          <input
            type="number"
            value={floor}
            onChange={(e) => setFloor(e.target.value)}
            required
            className="w-full border border-slate-200 rounded-xl p-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-slate-100"
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-slate-500 mb-1">Bedrooms</label>
          <input
            type="number"
            value={bedrooms}
            onChange={(e) => setBedrooms(e.target.value)}
            className="w-full border border-slate-200 rounded-xl p-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-slate-100"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-500 mb-1">Status</label>
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="w-full border border-slate-200 rounded-xl p-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-slate-100 bg-white"
          >
            <option value="Vacant">Vacant</option>
            <option value="Occupied">Occupied</option>
          </select>
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold text-slate-500 mb-1">Rent Amount ($)</label>
        <input
          type="number"
          placeholder="1500"
          value={rent}
          onChange={(e) => setRent(e.target.value)}
          required
          className="w-full border border-slate-200 rounded-xl p-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-slate-100"
        />
      </div>

      <div className="flex justify-end space-x-3 pt-4 border-t border-slate-50">
        <button
          type="button"
          onClick={onCancel}
          className="px-4 py-2 text-sm font-medium text-slate-500 hover:text-slate-700"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="bg-[#0f172a] text-white text-sm font-medium px-5 py-2 rounded-xl shadow-sm hover:bg-slate-800 transition"
        >
          {isEditing ? "Save Changes" : "Create Apartment"}
        </button>
      </div>
    </form>
  );
}

export default ApartmentForm;
