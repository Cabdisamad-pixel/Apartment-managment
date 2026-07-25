import React from "react";
import { HiOutlinePencil, HiOutlineTrash, HiOutlineHome } from "react-icons/hi2";
import StatusBadge from "./StatusBadge";

/**
 * ResidentsTable — premium enterprise-style data table (Stripe/Linear inspired).
 */
const ResidentsTable = ({ residents, isLoading, onEdit, onDelete }) => {
    if (isLoading) {
        return (
            <div className="flex items-center justify-center rounded-xl border border-gray-100 bg-white py-20 shadow-sm">
                <p className="text-sm text-gray-400">Loading residents...</p>
            </div>
        );
    }

    if (!residents || residents.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-gray-200 bg-white py-20 shadow-sm">
                <HiOutlineHome className="mb-3 text-gray-300" size={32} />
                <p className="text-sm font-medium text-gray-700">Resident lama helin</p>
                <p className="mt-1 text-xs text-gray-400">
                    Ku dar resident cusub si aad u bilowdo.
                </p>
            </div>
        );
    }

    return (
        <div className="overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm">
            <table className="min-w-full divide-y divide-gray-100">
                <thead className="bg-gray-50/60">
                    <tr>
                        <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wide text-gray-500">
                            Name
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wide text-gray-500">
                            Contact
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wide text-gray-500">
                            Unit
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wide text-gray-500">
                            Move-in Date
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wide text-gray-500">
                            Status
                        </th>
                        <th className="px-6 py-3 text-right text-xs font-semibold uppercase tracking-wide text-gray-500">
                            Actions
                        </th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                    {residents.map((resident) => (
                        <tr
                            key={resident.id}
                            className="transition hover:bg-gray-50/60"
                        >
                            <td className="whitespace-nowrap px-6 py-4 text-sm font-medium text-gray-900">
                                {resident.name}
                            </td>
                            <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-500">
                                {resident.contact}
                            </td>
                            <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-500">
                                {resident.unit?.unitNumber ??
                                    resident.unit?.id ??
                                    "—"}
                            </td>
                            <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-500">
                                {resident.moveInDate}
                            </td>
                            <td className="whitespace-nowrap px-6 py-4">
                                <StatusBadge status={resident.status} />
                            </td>
                            <td className="whitespace-nowrap px-6 py-4 text-right">
                                <div className="flex justify-end gap-1">
                                    <button
                                        type="button"
                                        onClick={() => onEdit(resident)}
                                        className="rounded-md p-2 text-gray-400 transition hover:bg-indigo-50 hover:text-indigo-600"
                                        aria-label="Edit"
                                    >
                                        <HiOutlinePencil size={16} />
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => onDelete(resident)}
                                        className="rounded-md p-2 text-gray-400 transition hover:bg-rose-50 hover:text-rose-600"
                                        aria-label="Delete"
                                    >
                                        <HiOutlineTrash size={16} />
                                    </button>
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default ResidentsTable;
