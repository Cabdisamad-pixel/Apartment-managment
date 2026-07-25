import React, { useEffect } from "react";
import { createPortal } from "react-dom";
import { useForm } from "react-hook-form";
import { HiX } from "react-icons/hi";

/**
 * ResidentFormDrawer
 * Slide-out drawer (React Portal) — isla pattern-ka Add Medication drawer-ka.
 * Isku-mid ayuu u shaqeeyaa Create iyo Update labadaba (mode="create" | "edit").
 *
 * Muhiim: contact waa ONE string field oo backend-ku filayo, taas oo user-ka
 * loogu muujinayo sida "Email" input (type="email") laakiin state/payload-ka
 * gudihiisa waxaa lagu haystaa magaca "contact" si uu ula socdo backend-ka.
 */
const emptyForm = {
    name: "",
    contact: "",
    unitId: "",
    moveInDate: "",
    status: "Active",
};

const ResidentFormDrawer = ({ isOpen, onClose, onSubmit, initialData, mode = "create" }) => {
    const {
        register,
        handleSubmit,
        reset,
        formState: { errors, isSubmitting },
    } = useForm({ defaultValues: emptyForm });

    useEffect(() => {
        if (isOpen) {
            if (mode === "edit" && initialData) {
                reset({
                    name: initialData.name || "",
                    contact: initialData.contact || "",
                    unitId: initialData.unit?.id ?? initialData.unitId ?? "",
                    moveInDate: initialData.moveInDate || "",
                    status: initialData.status || "Active",
                });
            } else {
                reset(emptyForm);
            }
        }
    }, [isOpen, mode, initialData, reset]);

    if (!isOpen) return null;

    const submitHandler = async (data) => {
        await onSubmit(data);
    };

    return createPortal(
        <div className="fixed inset-0 z-50 flex justify-end">
            {/* Overlay */}
            <div
                className="absolute inset-0 bg-gray-900/40 backdrop-blur-[2px] transition-opacity"
                onClick={onClose}
            />

            {/* Panel */}
            <div className="relative flex h-full w-full max-w-md flex-col bg-white shadow-xl ring-1 ring-black/5 animate-[slideIn_0.2s_ease-out]">
                <div className="flex items-center justify-between border-b border-gray-100 px-6 py-4">
                    <h2 className="text-base font-semibold text-gray-900">
                        {mode === "edit" ? "Wax ka beddel Resident" : "Ku dar Resident cusub"}
                    </h2>
                    <button
                        type="button"
                        onClick={onClose}
                        className="rounded-md p-1.5 text-gray-400 transition hover:bg-gray-100 hover:text-gray-600"
                        aria-label="Close"
                    >
                        <HiX size={18} />
                    </button>
                </div>

                <form
                    onSubmit={handleSubmit(submitHandler)}
                    className="flex flex-1 flex-col overflow-y-auto"
                >
                    <div className="flex-1 space-y-5 px-6 py-6">
                        {/* Name */}
                        <div>
                            <label className="mb-1.5 block text-sm font-medium text-gray-700">
                                Magaca
                            </label>
                            <input
                                type="text"
                                placeholder="Ahmed Hassan"
                                className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-900 shadow-sm outline-none transition focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                                {...register("name", { required: "Magaca waa loo baahan yahay" })}
                            />
                            {errors.name && (
                                <p className="mt-1 text-xs text-rose-600">{errors.name.message}</p>
                            )}
                        </div>

                        {/* Contact (backend: single string field) */}
                        <div>
                            <label className="mb-1.5 block text-sm font-medium text-gray-700">
                                Email
                            </label>
                            <input
                                type="email"
                                placeholder="ahmed@example.com"
                                className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-900 shadow-sm outline-none transition focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                                {...register("contact", {
                                    required: "Contact-ka waa loo baahan yahay",
                                })}
                            />
                            {errors.contact && (
                                <p className="mt-1 text-xs text-rose-600">{errors.contact.message}</p>
                            )}
                        </div>

                        {/* Unit Id */}
                        <div>
                            <label className="mb-1.5 block text-sm font-medium text-gray-700">
                                Unit ID
                            </label>
                            <input
                                type="number"
                                placeholder="Tusaale: 12"
                                className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-900 shadow-sm outline-none transition focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                                {...register("unitId", {
                                    required: "Unit ID waa loo baahan yahay",
                                    valueAsNumber: true,
                                })}
                            />
                            {errors.unitId && (
                                <p className="mt-1 text-xs text-rose-600">{errors.unitId.message}</p>
                            )}
                            <p className="mt-1 text-xs text-gray-400">
                                Haddii aad haysato /api/apartments, halkan waxaad ku beddeli
                                kartaa dropdown select ah.
                            </p>
                        </div>

                        {/* Move-in date */}
                        <div>
                            <label className="mb-1.5 block text-sm font-medium text-gray-700">
                                Move-in Date
                            </label>
                            <input
                                type="date"
                                className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-900 shadow-sm outline-none transition focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                                {...register("moveInDate", {
                                    required: "Move-in date waa loo baahan yahay",
                                })}
                            />
                            {errors.moveInDate && (
                                <p className="mt-1 text-xs text-rose-600">
                                    {errors.moveInDate.message}
                                </p>
                            )}
                        </div>

                        {/* Status */}
                        <div>
                            <label className="mb-1.5 block text-sm font-medium text-gray-700">
                                Status
                            </label>
                            <select
                                className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-900 shadow-sm outline-none transition focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                                {...register("status", { required: true })}
                            >
                                <option value="Active">Active</option>
                                <option value="Pending">Pending</option>
                                <option value="Inactive">Inactive</option>
                                <option value="Moved Out">Moved Out</option>
                            </select>
                        </div>
                    </div>

                    <div className="flex items-center justify-end gap-3 border-t border-gray-100 bg-gray-50/60 px-6 py-4">
                        <button
                            type="button"
                            onClick={onClose}
                            className="rounded-lg px-4 py-2 text-sm font-medium text-gray-600 transition hover:bg-gray-100"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            {isSubmitting
                                ? "Saving..."
                                : mode === "edit"
                                ? "Save changes"
                                : "Add Resident"}
                        </button>
                    </div>
                </form>
            </div>
        </div>,
        document.body
    );
};

export default ResidentFormDrawer;
