"use client";

import { useState, useEffect } from "react";

export default function CategoriesPage() {
  const [categories, setCategories] = useState<{ id: string; name: string; slug: string; productCount: number }[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("store_categories");
    if (saved) {
      try {
        setCategories(JSON.parse(saved));
      } catch (e) {}
    } else {
      setCategories([
        { id: "1", name: "Sneakers", slug: "sneakers", productCount: 45 },
        { id: "2", name: "Apparel", slug: "apparel", productCount: 12 },
        { id: "3", name: "Accessories", slug: "accessories", productCount: 8 },
      ]);
    }
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem("store_categories", JSON.stringify(categories));
    }
  }, [categories, isLoaded]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  
  const [editingCategory, setEditingCategory] = useState<{ id: string; name: string; slug: string; productCount: number } | null>(null);
  const [formData, setFormData] = useState({ name: "", slug: "" });

  const filteredCategories = categories.filter(c => c.name.toLowerCase().includes(searchQuery.toLowerCase()));

  const handleNameChange = (val: string) => {
    setFormData({
      ...formData,
      name: val,
      slug: val.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)+/g, "")
    });
  };

  const handleOpenAdd = () => {
    setEditingCategory(null);
    setFormData({ name: "", slug: "" });
    setIsModalOpen(true);
  };

  const handleOpenEdit = (c: { id: string; name: string; slug: string; productCount: number }) => {
    setEditingCategory(c);
    setFormData({ name: c.name, slug: c.slug });
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingCategory) {
      setCategories(categories.map(c => c.id === editingCategory.id ? { ...c, ...formData } : c));
    } else {
      setCategories([...categories, { id: Date.now().toString(), ...formData, productCount: 0 }]);
    }
    setIsModalOpen(false);
  };

  return (
    <div className="p-6 md:p-10 max-w-[1200px] mx-auto">
      {/* Header section */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-6">
        <div>
          <h1 className="font-headline text-3xl font-bold uppercase tracking-tight text-[#0A0A0A]">
            Categories
          </h1>
          <p className="font-body text-sm text-[#555555] mt-2">
            Manage product collections, categories, and URL slugs.
          </p>
        </div>
        
        <div className="flex items-center gap-4 w-full md:w-auto">
          {/* Search Bar */}
          <div className="relative flex-1 md:w-64">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-[18px] text-[#999999]">search</span>
            <input 
              type="text" 
              placeholder="Search categories..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-white border border-[#E5E5E5] text-sm text-[#0A0A0A] placeholder:text-[#999999] focus:outline-none focus:border-[#0A0A0A] transition-colors rounded-none"
            />
          </div>
          <button 
            onClick={handleOpenAdd}
            className="bg-[#0A0A0A] hover:bg-[#222222] text-white px-6 py-2.5 font-label text-xs tracking-widest uppercase font-bold transition-all whitespace-nowrap shadow-sm active:scale-95"
          >
            + Add Category
          </button>
        </div>
      </div>

      {/* Data Table */}
      <div className="bg-white border border-[#E5E5E5] overflow-hidden shadow-sm">
        <table className="w-full text-left text-sm">
          <thead className="bg-[#F8F8F8] border-b border-[#E5E5E5]">
            <tr>
              <th className="px-6 py-4 font-label text-[10px] tracking-widest uppercase text-[#555555] font-bold w-[40%]">Category Name</th>
              <th className="px-6 py-4 font-label text-[10px] tracking-widest uppercase text-[#555555] font-bold">URL Slug</th>
              <th className="px-6 py-4 font-label text-[10px] tracking-widest uppercase text-[#555555] font-bold">Products</th>
              <th className="px-6 py-4 font-label text-[10px] tracking-widest uppercase text-[#555555] font-bold text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E5E5E5] font-body">
            {filteredCategories.map((c) => (
              <tr key={c.id} className="hover:bg-[#FAFAFA] transition-colors group">
                <td className="px-6 py-4 font-semibold text-[#0A0A0A]">{c.name}</td>
                <td className="px-6 py-4 text-[#555555] font-mono text-xs tracking-wider">{c.slug}</td>
                <td className="px-6 py-4 text-[#555555]">
                  <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-[#F0F0F0] text-[#0A0A0A] font-bold text-[11px] border border-[#E5E5E5]">
                    {c.productCount}
                  </span>
                </td>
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
            {filteredCategories.length === 0 && (
              <tr>
                <td colSpan={4} className="px-6 py-16 text-center">
                  <span className="material-symbols-outlined text-[32px] text-[#CCCCCC] mb-3 block">category</span>
                  <p className="text-[#555555] font-medium text-sm">No categories found.</p>
                  <p className="text-[#999999] text-xs mt-1">Adjust your search or add a new category.</p>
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
                {editingCategory ? "Edit Category" : "Add New Category"}
              </h3>
              <button onClick={() => setIsModalOpen(false)} className="text-[#999999] hover:text-[#0A0A0A] transition-colors">
                <span className="material-symbols-outlined text-[20px]">close</span>
              </button>
            </div>
            
            <form className="p-6 space-y-5" onSubmit={handleSubmit}>
              <div>
                <label className="block font-label text-[10px] tracking-widest uppercase text-[#555555] font-bold mb-2">
                  Category Name *
                </label>
                <input 
                  type="text" 
                  required
                  value={formData.name}
                  onChange={(e) => handleNameChange(e.target.value)}
                  placeholder="e.g. Outerwear" 
                  className="w-full px-4 py-3 bg-white border border-[#E5E5E5] text-sm text-[#0A0A0A] focus:outline-none focus:border-[#0A0A0A] transition-colors rounded-none"
                />
              </div>

              <div>
                <label className="block font-label text-[10px] tracking-widest uppercase text-[#555555] font-bold mb-2">
                  URL Slug *
                </label>
                <div className="flex">
                  <span className="inline-flex items-center px-4 border border-r-0 border-[#E5E5E5] bg-[#FAFAFA] text-[#999999] text-sm font-mono">
                    /shop/
                  </span>
                  <input 
                    type="text" 
                    required
                    value={formData.slug}
                    onChange={(e) => setFormData({ ...formData, slug: e.target.value.toLowerCase().replace(/[^a-z0-9-]+/g, "-") })}
                    placeholder="outerwear" 
                    className="w-full px-4 py-3 bg-white border border-[#E5E5E5] text-sm text-[#0A0A0A] focus:outline-none focus:border-[#0A0A0A] transition-colors rounded-none font-mono"
                  />
                </div>
                <p className="text-[#999999] text-[11px] mt-2 font-body">The slug is used in the URL. It is auto-generated based on the name but can be manually edited.</p>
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
                  {editingCategory ? "Save Changes" : "Save Category"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
