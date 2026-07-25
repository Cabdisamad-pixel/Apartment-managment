// PriorityBadge.jsx
// Hawshiisa gaarka ah: kaliya wuxuu tusaa calaamadda mudnaanta
// (priority) - MEDIUM, HIGH, ama LOW - qaab midab leh sida design-ka.

function PriorityBadge({ priority }) {
  const styles = {
    HIGH: "bg-orange-100 text-orange-600",
    MEDIUM: "bg-amber-100 text-amber-700",
    LOW: "bg-slate-100 text-slate-500",
  };

  const style = styles[priority] || styles.LOW;

  return (
    <span
      className={`px-2 py-0.5 rounded-md text-[11px] font-bold tracking-wide ${style}`}
    >
      {priority}
    </span>
  );
}

export default PriorityBadge;
