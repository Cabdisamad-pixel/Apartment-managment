// RequestsPageHeader.jsx
// Hawshiisa gaarka ah: breadcrumb-ka, cinwaanka bogga, iyo badhanka
// "+ Create Request". Kaliya wuxuu wici karaa onCreateClick.

function RequestsPageHeader({ onCreateClick }) {
  return (
    <>
      {/* Breadcrumb */}
      <nav className="flex items-center text-sm text-slate-400 mb-6 space-x-2">
        <span>App</span>
        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
        </svg>
        <span className="text-slate-700 font-medium">Services</span>
      </nav>

      {/* Title & Create button */}
      <div className="flex justify-between items-start mb-8">
        <div>
          <h2 className="text-3xl font-bold text-slate-900">Service Requests</h2>
          <p className="text-slate-400 text-sm mt-1">Maintenance tickets and repairs</p>
        </div>
        <button
          onClick={onCreateClick}
          className="bg-emerald-500 text-white text-sm font-semibold px-5 py-2.5 rounded-xl shadow-sm hover:bg-emerald-600 transition flex items-center space-x-2"
        >
          <span>+</span>
          <span>Create Request</span>
        </button>
      </div>
    </>
  );
}

export default RequestsPageHeader;
