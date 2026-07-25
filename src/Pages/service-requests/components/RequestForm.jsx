// RequestForm.jsx
// Hawshiisa gaarka ah: kaliya wuxuu tusaa input-yada foomka
// (Title, Description, Unit, Category, Priority, Status) iyo
// badhamada Cancel/Submit. Foomkani state gaarkiisa ah ma haysto -
// dhammaan xogta waxay ka timaadaa parent-ka.

function RequestForm({
  title,
  setTitle,
  description,
  setDescription,
  unit,
  setUnit,
  category,
  setCategory,
  priority,
  setPriority,
  status,
  setStatus,
  isEditing,
  onSubmit,
  onCancel,
}) {
  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div>
        <label className="block text-xs font-semibold text-slate-500 mb-1">Title</label>
        <input
          type="text"
          placeholder="e.g. Leaky Faucet"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
          className="w-full border border-slate-200 rounded-xl p-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-slate-100"
        />
      </div>

      <div>
        <label className="block text-xs font-semibold text-slate-500 mb-1">Description</label>
        <textarea
          placeholder="Describe the issue..."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={3}
          className="w-full border border-slate-200 rounded-xl p-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-slate-100 resize-none"
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-slate-500 mb-1">Unit</label>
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
          <label className="block text-xs font-semibold text-slate-500 mb-1">Category</label>
          <input
            type="text"
            placeholder="e.g. Plumbing"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full border border-slate-200 rounded-xl p-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-slate-100"
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-slate-500 mb-1">Priority</label>
          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
            className="w-full border border-slate-200 rounded-xl p-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-slate-100 bg-white"
          >
            <option value="LOW">Low</option>
            <option value="MEDIUM">Medium</option>
            <option value="HIGH">High</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-500 mb-1">Status</label>
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="w-full border border-slate-200 rounded-xl p-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-slate-100 bg-white"
          >
            <option value="Pending">Pending</option>
            <option value="In Progress">In Progress</option>
            <option value="Completed">Completed</option>
          </select>
        </div>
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
          className="bg-emerald-500 text-white text-sm font-semibold px-5 py-2 rounded-xl shadow-sm hover:bg-emerald-600 transition"
        >
          {isEditing ? "Save Changes" : "Create Request"}
        </button>
      </div>
    </form>
  );
}

export default RequestForm;
