import PriorityBadge from "./PriorityBadge";
import StatusIndicator from "./StatusIndicator";
import RequestOptionsMenu from "./RequestOptionsMenu";

// ServiceRequestCard.jsx
// Hawshiisa gaarka ah: kaliya wuxuu tusaa hal ticket (card).
// Ma haysto state, ma sameeyo API calls - wuxuu u baahan yahay
// `request` object iyo callbacks onEdit/onDelete.

function ServiceRequestCard({ request, onEdit, onDelete }) {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
      {/* Top row: ticket id, priority, date, options menu */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center space-x-2 text-xs text-slate-400">
          <span>#{request.ticketId}</span>
          <PriorityBadge priority={request.priority} />
          <span>&bull;</span>
          <span>{request.date}</span>
        </div>
        <RequestOptionsMenu onEdit={() => onEdit(request)} onDelete={() => onDelete(request.id)} />
      </div>

      {/* Title & description */}
      <h3 className="text-lg font-bold text-slate-900 mb-1">{request.title}</h3>
      <p className="text-slate-500 text-sm mb-4">{request.description}</p>

      <div className="border-t border-slate-50 pt-4 flex items-center justify-between">
        <div className="flex items-center space-x-2 text-sm text-slate-600">
          <span className="w-6 h-6 rounded-full bg-slate-100 flex items-center justify-center text-xs text-slate-500 font-medium">
            U
          </span>
          <span>Unit {request.unit.unit}</span>
          <span className="text-slate-300">|</span>
          <span className="inline-flex items-center space-x-1 bg-slate-100 text-slate-600 rounded-full px-3 py-1 text-xs font-medium">
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 4a4 4 0 100 8 4 4 0 000-8zM3 20a8 8 0 0116 0" />
            </svg>
            <span>{request.category}</span>
          </span>
        </div>

        <StatusIndicator status={request.status} />
      </div>
    </div>
  );
}

export default ServiceRequestCard;
