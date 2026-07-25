"use client";

import { useState, useEffect } from "react";

export default function VariantsPage() {
  const [variants, setVariants] = useState<{ id: string; name: string; type: string; values: string[] }[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("store_variants");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        // Migrate old data that might have had 'options: number' instead of 'values: string[]'
        setVariants(parsed.map((p: any) => ({
          ...p,
          values: p.values || []
        })));
      } catch (e) {}
    } else {
      setVariants([
        { id: "1", name: "Size", type: "dropdown", values: ["S", "M", "L", "XL"] },
        { id: "2", name: "Fit", type: "radio", values: ["Slim", "Regular", "Oversized"] },
      ]);
    }
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem("store_variants", JSON.stringify(variants));
    }
  }, [variants, isLoaded]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  
  const [editingVariant, setEditingVariant] = useState<{ id: string; name: string; type: string; values: string[] } | null>(null);
  const [formData, setFormData] = useState<{ name: string; type: string; values: string[] }>({ name: "", type: "dropdown", values: [] });
  const [valueInput, setValueInput] = useState("");

  const filteredVariants = variants.filter(v => v.name.toLowerCase().includes(searchQuery.toLowerCase()));

  const handleOpenAdd = () => {
    setEditingVariant(null);
    setFormData({ name: "", type: "dropdown", values: [] });
    setValueInput("");
    setIsModalOpen(true);
  };

  const handleOpenEdit = (v: { id: string; name: string; type: string; values?: string[] }) => {
    setEditingVariant({ ...v, values: v.values || [] });
    setFormData({ name: v.name, type: v.type, values: v.values || [] });
    setValueInput("");
    setIsModalOpen(true);
  };

  const handleAddValue = () => {
    if (valueInput.trim() && !formData.values.includes(valueInput.trim())) {
      setFormData({ ...formData, values: [...formData.values, valueInput.trim()] });
      setValueInput("");
    }
  };

  const handleRemoveValue = (val: string) => {
    setFormData({ ...formData, values: formData.values.filter(v => v !== val) });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingVariant) {
      setVariants(variants.map(v => v.id === editingVariant.id ? { ...v, name: formData.name, type: formData.type, values: formData.values } : v));
    } else {
      setVariants([...variants, { id: Date.now().toString(), name: formData.name, type: formData.type, values: formData.values }]);
    }
    setIsModalOpen(false);
  };

  return (
    <div className="p-6 md:p-10 max-w-[1200px] mx-auto">
      {/* Header section */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-6">
        <div>
          <h1 className="font-headline text-3xl font-bold uppercase tracking-tight text-[#0A0A0A]">
            Variant Types
          </h1>
          <p className="font-body text-sm text-[#555555] mt-2">
            Manage global product variant structures such as sizes, fits, and dimensions.
          </p>
        </div>
        
        <div className="flex items-center gap-4 w-full md:w-auto">
          {/* Search Bar */}
          <div className="relative flex-1 md:w-64">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-[18px] text-[#999999]">search</span>
            <input 
              type="text" 
              placeholder="Search variants..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-white border border-[#E5E5E5] text-sm text-[#0A0A0A] placeholder:text-[#999999] focus:outline-none focus:border-[#0A0A0A] transition-colors rounded-none"
            />
          </div>
          <button 
            onClick={handleOpenAdd}
            className="bg-[#0A0A0A] hover:bg-[#222222] text-white px-6 py-2.5 font-label text-xs tracking-widest uppercase font-bold transition-all whitespace-nowrap shadow-sm active:scale-95"
          >
            + Add Variant
          </button>
        </div>
      </div>

      {/* Data Table */}
      <div className="bg-white border border-[#E5E5E5] overflow-hidden shadow-sm">
        <table className="w-full text-left text-sm">
          <thead className="bg-[#F8F8F8] border-b border-[#E5E5E5]">
            <tr>
              <th className="px-6 py-4 font-label text-[10px] tracking-widest uppercase text-[#555555] font-bold w-[40%]">Variant Name</th>
              <th className="px-6 py-4 font-label text-[10px] tracking-widest uppercase text-[#555555] font-bold">UI Type</th>
              <th className="px-6 py-4 font-label text-[10px] tracking-widest uppercase text-[#555555] font-bold">Options Count</th>
              <th className="px-6 py-4 font-label text-[10px] tracking-widest uppercase text-[#555555] font-bold text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E5E5E5] font-body">
            {filteredVariants.map((v) => (
              <tr key={v.id} className="hover:bg-[#FAFAFA] transition-colors group">
                <td className="px-6 py-4 font-semibold text-[#0A0A0A]">{v.name}</td>
                <td className="px-6 py-4">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#F5F5F5] border border-[#E5E5E5] rounded-sm text-[#555555] font-label text-[9px] uppercase tracking-widest font-bold">
                    <span className="material-symbols-outlined text-[14px]">
                      {v.type === "dropdown" ? "arrow_drop_down_circle" : v.type === "radio" ? "radio_button_checked" : "palette"}
                    </span>
                    {v.type}
                  </span>
                </td>
                <td className="px-6 py-4 text-[#555555]">{v.values?.length || 0} Configured</td>
                <td className="px-6 py-4 text-right">
                  <button 
                    onClick={() => handleOpenEdit(v)}
                    className="text-[#555555] hover:text-[#0A0A0A] transition-colors font-label text-[10px] tracking-widest uppercase font-semibold"
                  >
                    Edit
                  </button>
                </td>
              </tr>
            ))}
            {filteredVariants.length === 0 && (
              <tr>
                <td colSpan={4} className="px-6 py-16 text-center">
                  <span className="material-symbols-outlined text-[32px] text-[#CCCCCC] mb-3 block">format_list_bulleted</span>
                  <p className="text-[#555555] font-medium text-sm">No variant types found.</p>
                  <p className="text-[#999999] text-xs mt-1">Adjust your search or add a new variant.</p>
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
                {editingVariant ? "Edit Variant Type" : "Add New Variant Type"}
              </h3>
              <button onClick={() => setIsModalOpen(false)} className="text-[#999999] hover:text-[#0A0A0A] transition-colors">
                <span className="material-symbols-outlined text-[20px]">close</span>
              </button>
            </div>
            
            <form className="p-6 space-y-5" onSubmit={handleSubmit}>
              <div>
                <label className="block font-label text-[10px] tracking-widest uppercase text-[#555555] font-bold mb-2">
                  Variant Name *
                </label>
                <input 
                  type="text" 
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. Shoe Size" 
                  className="w-full px-4 py-3 bg-white border border-[#E5E5E5] text-sm text-[#0A0A0A] focus:outline-none focus:border-[#0A0A0A] transition-colors rounded-none"
                />
              </div>

              <div>
                <label className="block font-label text-[10px] tracking-widest uppercase text-[#555555] font-bold mb-2">
                  Display Type (UI) *
                </label>
                <select 
                  required
                  value={formData.type}
                  onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                  className="w-full px-4 py-3 bg-white border border-[#E5E5E5] text-sm text-[#0A0A0A] focus:outline-none focus:border-[#0A0A0A] transition-colors rounded-none appearance-none"
                  style={{ backgroundImage: 'url(\'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="%23555555" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>\')', backgroundPosition: 'right 12px center', backgroundRepeat: 'no-repeat', backgroundSize: '16px' }}
                >
                  <option value="dropdown">Dropdown Select</option>
                  <option value="radio">Radio Buttons (Boxes)</option>
                  <option value="swatch">Visual Swatches</option>
                </select>
              </div>

              <div>
                <label className="block font-label text-[10px] tracking-widest uppercase text-[#555555] font-bold mb-2">
                  Variant Values (Options)
                </label>
                <div className="flex gap-2 mb-3">
                  <input
                    type="text"
                    value={valueInput}
                    onChange={(e) => setValueInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        handleAddValue();
                      }
                    }}
                    placeholder="e.g. Small, Medium, Large"
                    className="flex-1 px-4 py-3 bg-white border border-[#E5E5E5] text-sm text-[#0A0A0A] focus:outline-none focus:border-[#0A0A0A] transition-colors rounded-none"
                  />
                  <button
                    type="button"
                    onClick={handleAddValue}
                    className="bg-[#0A0A0A] text-white px-4 font-label text-[10px] tracking-widest uppercase font-bold transition-all shadow-sm hover:bg-[#222222]"
                  >
                    Add
                  </button>
                </div>
                
                {formData.values.length > 0 ? (
                  <div className="flex flex-wrap gap-2 max-h-32 overflow-y-auto">
                    {formData.values.map((val) => (
                      <span key={val} className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#F5F5F5] border border-[#E5E5E5] rounded-sm text-[#0A0A0A] font-body text-xs">
                        {val}
                        <button 
                          type="button" 
                          onClick={() => handleRemoveValue(val)}
                          className="text-[#999999] hover:text-[#DA291C] transition-colors flex items-center justify-center"
                        >
                          <span className="material-symbols-outlined text-[14px]">close</span>
                        </button>
                      </span>
                    ))}
                  </div>
                ) : (
                  <p className="text-[10px] text-[#999999] italic">No values added yet. Type and click Add.</p>
                )}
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
                  {editingVariant ? "Save Changes" : "Save Variant"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
