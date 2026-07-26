// StatusIndicator.jsx
// Hawshiisa gaarka ah: kaliya wuxuu tusaa xaaladda codsiga
// (Pending / In Progress / Completed) isla alaabta icon-ka ku habboon.

function StatusIndicator({ status }) {
  if (status === "Pending") {
    return (
      <span className="inline-flex items-center space-x-1.5 text-amber-600 font-medium text-sm">
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
        </svg>
        <span>Pending</span>
      </span>
    );
  }

  if (status === "In Progress") {
    return (
      <span className="inline-flex items-center space-x-1.5 text-blue-600 font-medium text-sm">
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <span>In Progress</span>
      </span>
    );
  }

  // Completed
  return (
    <span className="inline-flex items-center space-x-1.5 text-emerald-600 font-medium text-sm">
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
      <span>Completed</span>
    </span>
  );
}

export default StatusIndicator;
