"use client";

import { useState, useEffect } from "react";

export default function BrandsPage() {
  const [brands, setBrands] = useState<{ id: string; name: string; origin: string; active: boolean }[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("store_brands");
    if (saved) {
      try {
        setBrands(JSON.parse(saved));
      } catch (e) {}
    } else {
      setBrands([
        { id: "1", name: "Nike", origin: "USA", active: true },
        { id: "2", name: "Adidas", origin: "Germany", active: true },
        { id: "3", name: "Supreme", origin: "USA", active: true },
        { id: "4", name: "Asics", origin: "Japan", active: false },
      ]);
    }
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem("store_brands", JSON.stringify(brands));
    }
  }, [brands, isLoaded]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  
  const [editingBrand, setEditingBrand] = useState<{ id: string; name: string; origin: string; active: boolean } | null>(null);
  const [formData, setFormData] = useState({ name: "", origin: "", active: true });

  const filteredBrands = brands.filter(b => b.name.toLowerCase().includes(searchQuery.toLowerCase()));

  const handleOpenAdd = () => {
    setEditingBrand(null);
    setFormData({ name: "", origin: "", active: true });
    setIsModalOpen(true);
  };

  const handleOpenEdit = (b: { id: string; name: string; origin: string; active: boolean }) => {
    setEditingBrand(b);
    setFormData({ name: b.name, origin: b.origin, active: b.active });
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingBrand) {
      setBrands(brands.map(b => b.id === editingBrand.id ? { ...b, ...formData } : b));
    } else {
      setBrands([...brands, { id: Date.now().toString(), ...formData }]);
    }
    setIsModalOpen(false);
  };

  return (
    <div className="p-6 md:p-10 max-w-[1200px] mx-auto">
      {/* Header section */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-6">
        <div>
          <h1 className="font-headline text-3xl font-bold uppercase tracking-tight text-[#0A0A0A]">
            Brands & Vendors
          </h1>
          <p className="font-body text-sm text-[#555555] mt-2">
            Manage the list of designers, brands, and vendors available in your catalog.
          </p>
        </div>
        
        <div className="flex items-center gap-4 w-full md:w-auto">
          {/* Search Bar */}
          <div className="relative flex-1 md:w-64">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-[18px] text-[#999999]">search</span>
            <input 
              type="text" 
              placeholder="Search brands..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-white border border-[#E5E5E5] text-sm text-[#0A0A0A] placeholder:text-[#999999] focus:outline-none focus:border-[#0A0A0A] transition-colors rounded-none"
            />
          </div>
          <button 
            onClick={handleOpenAdd}
            className="bg-[#0A0A0A] hover:bg-[#222222] text-white px-6 py-2.5 font-label text-xs tracking-widest uppercase font-bold transition-all whitespace-nowrap shadow-sm active:scale-95"
          >
            + Add Brand
          </button>
        </div>
      </div>

      {/* Data Table */}
      <div className="bg-white border border-[#E5E5E5] overflow-hidden shadow-sm">
        <table className="w-full text-left text-sm">
          <thead className="bg-[#F8F8F8] border-b border-[#E5E5E5]">
            <tr>
              <th className="px-6 py-4 font-label text-[10px] tracking-widest uppercase text-[#555555] font-bold w-[40%]">Brand Name</th>
              <th className="px-6 py-4 font-label text-[10px] tracking-widest uppercase text-[#555555] font-bold">Origin/Notes</th>
              <th className="px-6 py-4 font-label text-[10px] tracking-widest uppercase text-[#555555] font-bold">Status</th>
              <th className="px-6 py-4 font-label text-[10px] tracking-widest uppercase text-[#555555] font-bold text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E5E5E5] font-body">
            {filteredBrands.map((b) => (
              <tr key={b.id} className="hover:bg-[#FAFAFA] transition-colors group">
                <td className="px-6 py-4 font-semibold text-[#0A0A0A] flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-[#F0F0F0] flex items-center justify-center text-[#555555] font-bold text-xs uppercase border border-[#E5E5E5]">
                    {b.name.charAt(0)}
                  </div>
                  {b.name}
                </td>
                <td className="px-6 py-4 text-[#555555]">{b.origin}</td>
                <td className="px-6 py-4">
                  <span className={`inline-flex items-center px-2.5 py-1 rounded-sm font-label text-[9px] uppercase tracking-widest font-bold border ${
                    b.active ? "bg-[#c8ff00]/10 text-[#0A0A0A] border-[#c8ff00]/50" : "bg-[#F5F5F5] text-[#777777] border-[#E5E5E5]"
                  }`}>
                    {b.active ? "Active" : "Inactive"}
                  </span>
                </td>
                <td className="px-6 py-4 text-right">
                  <button 
                    onClick={() => handleOpenEdit(b)}
                    className="text-[#555555] hover:text-[#0A0A0A] transition-colors font-label text-[10px] tracking-widest uppercase font-semibold"
                  >
                    Edit
                  </button>
                </td>
              </tr>
            ))}
            {filteredBrands.length === 0 && (
              <tr>
                <td colSpan={4} className="px-6 py-16 text-center">
                  <span className="material-symbols-outlined text-[32px] text-[#CCCCCC] mb-3 block">inventory_2</span>
                  <p className="text-[#555555] font-medium text-sm">No brands found.</p>
                  <p className="text-[#999999] text-xs mt-1">Adjust your search or add a new brand.</p>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Add Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in duration-200">
          <div className="bg-white border border-[#E5E5E5] shadow-2xl w-full max-w-md animate-in slide-in-from-bottom-4 duration-300">
            <div className="flex items-center justify-between border-b border-[#E5E5E5] px-6 py-5">
              <h3 className="font-display text-lg font-bold text-[#0A0A0A] uppercase tracking-wide">
                {editingBrand ? "Edit Brand" : "Add New Brand"}
              </h3>
              <button onClick={() => setIsModalOpen(false)} className="text-[#999999] hover:text-[#0A0A0A] transition-colors">
                <span className="material-symbols-outlined text-[20px]">close</span>
              </button>
            </div>
            
            <form className="p-6 space-y-5" onSubmit={handleSubmit}>
              <div>
                <label className="block font-label text-[10px] tracking-widest uppercase text-[#555555] font-bold mb-2">
                  Brand Name *
                </label>
                <input 
                  type="text" 
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. Balenciaga" 
                  className="w-full px-4 py-3 bg-white border border-[#E5E5E5] text-sm text-[#0A0A0A] focus:outline-none focus:border-[#0A0A0A] transition-colors rounded-none"
                />
              </div>

              <div>
                <label className="block font-label text-[10px] tracking-widest uppercase text-[#555555] font-bold mb-2">
                  Origin / Description
                </label>
                <input 
                  type="text" 
                  value={formData.origin}
                  onChange={(e) => setFormData({ ...formData, origin: e.target.value })}
                  placeholder="e.g. France, Luxury" 
                  className="w-full px-4 py-3 bg-white border border-[#E5E5E5] text-sm text-[#0A0A0A] focus:outline-none focus:border-[#0A0A0A] transition-colors rounded-none"
                />
              </div>

              <div className="flex items-center gap-3 pt-2">
                <input 
                  type="checkbox" 
                  id="brandStatus" 
                  className="w-4 h-4 accent-[#0A0A0A] cursor-pointer" 
                  checked={formData.active}
                  onChange={(e) => setFormData({ ...formData, active: e.target.checked })}
                />
                <label htmlFor="brandStatus" className="font-body text-sm text-[#0A0A0A] cursor-pointer font-medium">
                  Set as Active
                </label>
              </div>

              <div className="pt-4 flex gap-3 justify-end border-t border-[#E5E5E5] mt-6 !pb-0">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-6 py-2.5 border border-[#E5E5E5] hover:border-[#0A0A0A] text-[#0A0A0A] font-label text-xs tracking-widest uppercase font-semibold transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-[#0A0A0A] hover:bg-[#222222] text-white px-8 py-2.5 font-label text-xs tracking-widest uppercase font-bold transition-all shadow-md active:scale-95"
                >
                  {editingBrand ? "Save Changes" : "Save Brand"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
