import StatusBadge from "./StatusBadge";

// ApartmentsTable.jsx
// Hawshiisa gaarka ah: kaliya wuxuu tusaa liiska apartment-yada
// (row by row). Ma haysto state, ma sameeyo API calls - wuxuu
// kaliya u baahan yahay `apartments` array iyo labada callback:
// onEdit iyo onDelete.

function ApartmentsTable({ apartments, onEdit, onDelete }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="border-b border-slate-100 text-slate-400 text-sm font-semibold">
            <th className="pb-4 pt-2 font-medium w-[12%]">Unit</th>
            <th className="pb-4 pt-2 font-medium w-[12%]">Floor</th>
            <th className="pb-4 pt-2 font-medium w-[25%]">Type</th>
            <th className="pb-4 pt-2 font-medium w-[25%]">Status</th>
            <th className="pb-4 pt-2 font-medium w-[14%]">Rent</th>
            <th className="pb-4 pt-2 font-medium w-[12%] text-right">Actions</th>
          </tr>
        </thead>

        <tbody className="text-slate-700 text-sm font-medium">
          {apartments.length === 0 ? (
            <tr>
              <td colSpan="6" className="text-center py-8 text-slate-400 font-normal">
                No apartments found. Click "+ Add New Apartment" to create one.
              </td>
            </tr>
          ) : (
            apartments.map((apt) => (
              <tr key={apt.id} className="border-b border-slate-50 hover:bg-slate-50/50 transition">
                <td className="py-4 font-bold text-slate-800">{apt.unit}</td>
                <td className="py-4 text-slate-500">{apt.floor.floor}</td>
                <td className="py-4 text-slate-500">{apt.type} rooms</td>
                <td className="py-4">
                  <StatusBadge status={apt.status} />
                </td>
                <td className="py-4 font-semibold text-slate-800">${apt.rent}</td>

                {/* Badhamada Edit iyo Delete */}
                <td className="py-4 text-right">
                  <div className="flex items-center justify-end space-x-2">
                    <button
                      onClick={() => onEdit(apt)}
                      className="p-1 text-slate-400 hover:text-slate-600 transition"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                      </svg>
                    </button>
                    <button
                      onClick={() => onDelete(apt.id)}
                      className="p-1 text-red-400 hover:text-red-600 bg-red-50 hover:bg-red-100 rounded p-1 transition"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-4v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  </div>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default ApartmentsTable;
