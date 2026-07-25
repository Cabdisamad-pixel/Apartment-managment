import React from "react";

/**
 * StatusBadge — muujiya xaaladda resident-ka (Active, Pending, Inactive, ...)
 * si isku mid ah loola dhaqmo qaab enterprise ah (Stripe/Linear style pill badges).
 */
const STATUS_STYLES = {
    active: "bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-600/20",
    pending: "bg-amber-50 text-amber-700 ring-1 ring-inset ring-amber-600/20",
    inactive: "bg-gray-100 text-gray-600 ring-1 ring-inset ring-gray-500/20",
    moved_out: "bg-rose-50 text-rose-700 ring-1 ring-inset ring-rose-600/20",
};

const StatusBadge = ({ status }) => {
    const key = (status || "").toLowerCase().replace(/\s+/g, "_");
    const style = STATUS_STYLES[key] || STATUS_STYLES.inactive;

    return (
        <span
            className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium capitalize ${style}`}
        >
            {status || "Unknown"}
        </span>
    );
};

export default StatusBadge;
