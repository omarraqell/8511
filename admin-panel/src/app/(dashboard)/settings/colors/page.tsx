"use client";

import { useState, useEffect } from "react";

export default function ColorsPage() {
  const [colors, setColors] = useState<{ id: string; name: string; hex: string }[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("store_colors");
    if (saved) {
      try {
        setColors(JSON.parse(saved));
      } catch (e) {}
    } else {
      setColors([
        { id: "1", name: "Core Black", hex: "#000000" },
        { id: "2", name: "Summit White", hex: "#FFFFFF" },
        { id: "3", name: "University Red", hex: "#DA291C" },
        { id: "4", name: "Midnight Navy", hex: "#1A237E" },
      ]);
    }
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem("store_colors", JSON.stringify(colors));
    }
  }, [colors, isLoaded]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  
  const [editingColor, setEditingColor] = useState<{ id: string; name: string; hex: string } | null>(null);
  const [formData, setFormData] = useState({ name: "", hex: "#000000" });

  const filteredColors = colors.filter(c => c.name.toLowerCase().includes(searchQuery.toLowerCase()));

  const handleOpenAdd = () => {
    setEditingColor(null);
    setFormData({ name: "", hex: "#000000" });
    setIsModalOpen(true);
  };

  const handleOpenEdit = (c: { id: string; name: string; hex: string }) => {
    setEditingColor(c);
    setFormData({ name: c.name, hex: c.hex });
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingColor) {
      setColors(colors.map(c => c.id === editingColor.id ? { ...c, ...formData } : c));
    } else {
      setColors([...colors, { id: Date.now().toString(), ...formData }]);
    }
    setIsModalOpen(false);
  };

  return (
    <div className="p-6 md:p-10 max-w-[1200px] mx-auto">
      {/* Header section */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-6">
        <div>
          <h1 className="font-headline text-3xl font-bold uppercase tracking-tight text-[#0A0A0A]">
            Colors
          </h1>
          <p className="font-body text-sm text-[#555555] mt-2">
            Manage global color swatches and their corresponding HEX codes.
          </p>
        </div>
        
        <div className="flex items-center gap-4 w-full md:w-auto">
          {/* Search Bar */}
          <div className="relative flex-1 md:w-64">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-[18px] text-[#999999]">search</span>
            <input 
              type="text" 
              placeholder="Search colors..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-white border border-[#E5E5E5] text-sm text-[#0A0A0A] placeholder:text-[#999999] focus:outline-none focus:border-[#0A0A0A] transition-colors rounded-none"
            />
          </div>
          <button 
            onClick={handleOpenAdd}
            className="bg-[#0A0A0A] hover:bg-[#222222] text-white px-6 py-2.5 font-label text-xs tracking-widest uppercase font-bold transition-all whitespace-nowrap shadow-sm active:scale-95"
          >
            + Add Color
          </button>
        </div>
      </div>

      {/* Data Table */}
      <div className="bg-white border border-[#E5E5E5] overflow-hidden shadow-sm">
        <table className="w-full text-left text-sm">
          <thead className="bg-[#F8F8F8] border-b border-[#E5E5E5]">
            <tr>
              <th className="px-6 py-4 font-label text-[10px] tracking-widest uppercase text-[#555555] font-bold w-20">Preview</th>
              <th className="px-6 py-4 font-label text-[10px] tracking-widest uppercase text-[#555555] font-bold w-[40%]">Color Name</th>
              <th className="px-6 py-4 font-label text-[10px] tracking-widest uppercase text-[#555555] font-bold">HEX Code</th>
              <th className="px-6 py-4 font-label text-[10px] tracking-widest uppercase text-[#555555] font-bold text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E5E5E5] font-body">
            {filteredColors.map((c) => (
              <tr key={c.id} className="hover:bg-[#FAFAFA] transition-colors group">
                <td className="px-6 py-4">
                  <div 
                    className="w-8 h-8 rounded-full border border-[#0A0A0A]/10 shadow-sm"
                    style={{ backgroundColor: c.hex }}
                  />
                </td>
                <td className="px-6 py-4 font-semibold text-[#0A0A0A]">{c.name}</td>
                <td className="px-6 py-4 text-[#555555] font-mono text-xs uppercase tracking-wider">{c.hex}</td>
                <td className="px-6 py-4 text-right">
                  <button 
                    onClick={() => handleOpenEdit(c)}
                    className="text-[#555555] hover:text-[#0A0A0A] transition-colors font-label text-[10px] tracking-widest uppercase font-semibold"
                  >
                    Edit
                  </button>
                </td>
              </tr>
            ))}
            {filteredColors.length === 0 && (
              <tr>
                <td colSpan={4} className="px-6 py-16 text-center">
                  <span className="material-symbols-outlined text-[32px] text-[#CCCCCC] mb-3 block">palette</span>
                  <p className="text-[#555555] font-medium text-sm">No colors found.</p>
                  <p className="text-[#999999] text-xs mt-1">Adjust your search or add a new color.</p>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Add Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in duration-200">
          <div className="bg-white border border-[#E5E5E5] shadow-2xl w-full max-w-sm animate-in slide-in-from-bottom-4 duration-300">
            <div className="flex items-center justify-between border-b border-[#E5E5E5] px-6 py-5">
              <h3 className="font-display text-lg font-bold text-[#0A0A0A] uppercase tracking-wide">
                {editingColor ? "Edit Color" : "Add New Color"}
              </h3>
              <button onClick={() => setIsModalOpen(false)} className="text-[#999999] hover:text-[#0A0A0A] transition-colors">
                <span className="material-symbols-outlined text-[20px]">close</span>
              </button>
            </div>
            
            <form className="p-6 space-y-5" onSubmit={handleSubmit}>
              <div>
                <label className="block font-label text-[10px] tracking-widest uppercase text-[#555555] font-bold mb-2">
                  Color Name *
                </label>
                <input 
                  type="text" 
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. Royal Blue" 
                  className="w-full px-4 py-3 bg-white border border-[#E5E5E5] text-sm text-[#0A0A0A] focus:outline-none focus:border-[#0A0A0A] transition-colors rounded-none"
                />
              </div>

              <div>
                <label className="block font-label text-[10px] tracking-widest uppercase text-[#555555] font-bold mb-2">
                  HEX Code *
                </label>
                <div className="flex gap-3">
                  <input 
                    type="color"
                    value={formData.hex}
                    onChange={(e) => setFormData({ ...formData, hex: e.target.value })}
                    className="w-12 h-12 p-1 bg-white border border-[#E5E5E5] cursor-pointer"
                  />
                  <input 
                    type="text" 
                    required
                    value={formData.hex}
                    onChange={(e) => setFormData({ ...formData, hex: e.target.value })}
                    placeholder="#000000" 
                    className="flex-1 px-4 py-3 bg-white border border-[#E5E5E5] text-sm text-[#0A0A0A] font-mono focus:outline-none focus:border-[#0A0A0A] transition-colors rounded-none uppercase"
                  />
                </div>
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
                  {editingColor ? "Save Changes" : "Save Color"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
