// SearchBar.jsx
// Hawshiisa gaarka ah: input-ka raadinta unit number-ka.
// Fadlan xasuusnow: hadda uma diray onChange xagga parent-ka
// sababtoo ah code-kii asalka ahaa ma lahayn filter logic - wuxuu
// ahaa UI kaliya. Haddii aad rabto in raadinta si dhab ah u shaqeyso,
// waxaad ku dari kartaa onSearch prop halkan.

function SearchBar() {
  return (
    <div className="relative w-80 mb-6">
      <span className="absolute inset-y-0 left-3 flex items-center text-slate-400">
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
        </svg>
      </span>
      <input
        type="text"
        placeholder="Search unit number..."
        className="w-full pl-9 pr-4 py-2 text-sm rounded-xl border border-slate-200 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-200 transition"
      />
    </div>
  );
}

export default SearchBar;
