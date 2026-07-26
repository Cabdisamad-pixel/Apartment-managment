import React, { useState } from "react";
import { useNavigate } from "react-router";
import authAPI from "../../API/services/authAPI";

function Header() {
  const navigate = useNavigate();
  const [showLogoutModal, setShowLogoutModal] = useState(false);

  const user = authAPI.getCurrentUser(); // { id, name, email, role } ama null

  const displayName = user?.name || "Guest";
  const displayRole = user?.role || "";
  const initial = displayName.charAt(0).toUpperCase();

  const handleOpenLogoutModal = () => {
    setShowLogoutModal(true);
  };

  const handleCancelLogout = () => {
    setShowLogoutModal(false);
  };

  const handleConfirmLogout = () => {
    authAPI.logout(); // ka saara token iyo user localStorage
    setShowLogoutModal(false);
    navigate("/login", { replace: true });
  };

  return (
    <>
      <header className="flex flex-col gap-4 border-b max-w-full border-slate-200 bg-white px-5 py-4 md:flex-row md:items-center md:justify-between md:px-5">
        <h2 className="text-2xl font-bold text-slate-900 "></h2>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative">
            <span className="absolute left-4 top-2.5 text-slate-400">⌕</span>
            <input
              type="text"
              placeholder="Search..."
              className="w-full rounded-2xl bg-slate-100 py-2 pl-11 pr-4 outline-none focus:ring-2 focus:ring-emerald-500 sm:w-72"
            />
          </div>

          <div className="flex items-center justify-between gap-4">
            {/* <button className="relative text-xl text-slate-500">
              🔔
              <span className="absolute right-0 top-0 h-2 w-2 rounded-full bg-red-500"></span>
            </button> */}

            <button
              type="button"
              onClick={handleOpenLogoutModal}
              className="flex items-center gap-3 rounded-xl px-2 py-1 transition hover:bg-slate-100"
            >
              <div className="text-right">
                <p className="font-semibold text-slate-900">{displayName}</p>
                <p className="text-sm text-slate-500">{displayRole}</p>
              </div>
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-rose-100 font-bold text-rose-600">
                {initial}
              </div>
            </button>
          </div>
        </div>
      </header>

      {showLogoutModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-xl">
            <h3 className="text-lg font-semibold text-slate-900">
              Ma hubtaa inaad rabto inaad ka baxdo?
            </h3>
            <p className="mt-2 text-sm text-slate-500">
              Waxaad ka baxaysaa akoonkaaga ({displayName}). Waa inaad mar kale login gareysaa si aad u sii wadato.
            </p>

            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={handleCancelLogout}
                className="rounded-xl px-4 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-100"
              >
                Iska daa
              </button>
              <button
                type="button"
                onClick={handleConfirmLogout}
                className="rounded-xl bg-rose-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-rose-700"
              >
                Log Out
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default Header;