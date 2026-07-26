// FiltersPanel.jsx
// Hawshiisa gaarka ah: kaararka "Filters" ee dhinaca midig, kaliya
// wuxuu haystaa dropdown-ka Status. Marka la doorto qiime cusub
// wuxuu wici karaa onStatusChange si parent-ku u sifeeyo (filter)
// liiska codsiyada.

function FiltersPanel({ statusFilter, onStatusChange }) {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
      <div className="flex items-center space-x-2 text-slate-800 font-bold mb-4">
        <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 4h18l-7 8v6l-4 2v-8L3 4z" />
        </svg>
        <span>Filters</span>
      </div>

      <label className="block text-xs font-semibold text-slate-500 mb-1.5">Status</label>
      <select
        value={statusFilter}
        onChange={(e) => onStatusChange(e.target.value)}
        className="w-full border border-slate-200 rounded-xl p-2.5 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-slate-100 bg-white"
      >
        <option value="All">All Statuses</option>
        <option value="Pending">Pending</option>
        <option value="In Progress">In Progress</option>
        <option value="Completed">Completed</option>
      </select>
    </div>
  );
}

export default FiltersPanel;
