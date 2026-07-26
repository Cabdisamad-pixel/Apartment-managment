// QuickActionsPanel.jsx
// Hawshiisa gaarka ah: kaararka madow ee "Quick Actions" iyo
// badhanka "Schedule Maintenance". Kaliya wuxuu wici karaa
// onScheduleClick marka badhanku la riixo.

function QuickActionsPanel({ onScheduleClick }) {
  return (
    <div className="bg-[#0f172a] rounded-2xl p-6">
      <h3 className="text-white text-lg font-bold mb-1">Quick Actions</h3>
      <p className="text-slate-400 text-sm mb-5">Manage maintenance tasks</p>

      <button
        onClick={onScheduleClick}
        className="w-full flex items-center justify-between bg-slate-800/70 hover:bg-slate-800 text-white text-sm font-medium rounded-xl px-4 py-3 transition"
      >
        <span>Schedule Maintenance</span>
        <svg className="w-4 h-4 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      </button>
    </div>
  );
}

export default QuickActionsPanel;
