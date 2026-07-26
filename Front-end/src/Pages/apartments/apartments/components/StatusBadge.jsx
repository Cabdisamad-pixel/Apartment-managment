// StatusBadge.jsx
// Hawshiisa gaarka ah: kaliya wuxuu tusaa calaamadda xaaladda apartment-ka
// (Vacant ama Occupied). Ma qabto xog kale, ma qabto state.

function StatusBadge({ status }) {
  if (status === "Vacant") {
    return (
      <span className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full text-xs bg-slate-100 text-slate-600 font-medium border border-slate-200/50 w-28">
        <svg className="w-3.5 h-3.5 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"></path>
        </svg>
        <span>Vacant</span>
      </span>
    );
  }

  return (
    <span className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full text-xs bg-emerald-50 text-emerald-600 font-medium border border-emerald-100 w-28">
      <svg className="w-3.5 h-3.5 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
      </svg>
      <span>Occupied</span>
    </span>
  );
}

export default StatusBadge;
