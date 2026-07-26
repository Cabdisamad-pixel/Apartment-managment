import React from "react";
import { createPortal } from "react-dom";
import { HiOutlineExclamationTriangle } from "react-icons/hi2";

/**
 * DeleteResidentModal — confirmation dialog ka hor inta aan la deleteynin.
 */
const DeleteResidentModal = ({ isOpen, resident, onConfirm, onCancel, isDeleting }) => {
    if (!isOpen) return null;

    return createPortal(
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
            <div
                className="absolute inset-0 bg-gray-900/40 backdrop-blur-[2px]"
                onClick={onCancel}
            />

            <div className="relative w-full max-w-sm rounded-xl bg-white p-6 shadow-xl ring-1 ring-black/5">
                <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-rose-50">
                        <HiOutlineExclamationTriangle className="text-rose-600" size={20} />
                    </div>
                    <div>
                        <h3 className="text-sm font-semibold text-gray-900">
                            Delete Resident
                        </h3>
                        <p className="mt-1 text-sm text-gray-500">
                            Ma hubtaa inaad delete gareyneyso{" "}
                            <span className="font-medium text-gray-700">
                                {resident?.name}
                            </span>
                            ? Falkani lama soo celin karo.
                        </p>
                    </div>
                </div>

                <div className="mt-6 flex justify-end gap-3">
                    <button
                        type="button"
                        onClick={onCancel}
                        className="rounded-lg px-4 py-2 text-sm font-medium text-gray-600 transition hover:bg-gray-100"
                    >
                        Cancel
                    </button>
                    <button
                        type="button"
                        onClick={onConfirm}
                        disabled={isDeleting}
                        className="rounded-lg bg-rose-600 px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-rose-700 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                        {isDeleting ? "Deleting..." : "Delete"}
                    </button>
                </div>
            </div>
        </div>,
        document.body
    );
};

export default DeleteResidentModal;
