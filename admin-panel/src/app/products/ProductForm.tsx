"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { addProduct, updateProduct, uploadImage } from "@/app/actions/admin";
import { useToast } from "@/lib/toast";

interface VariantInput {
  sizeEu: string;
  stock: number;
}

interface ProductFormProps {
  productId?: number;
  initialData?: {
    name: string;
    slug: string;
    brandName: string;
    description: string;
    imageUrl: string;
    basePrice: number;
    variants: VariantInput[];
    images?: string[];
  };
  brands: { name: string; slug: string }[];
}

const PRESET_SNEAKERS = ["40", "41", "42", "43", "44", "45", "46"];
const PRESET_APPAREL = ["XS", "S", "M", "L", "XL", "XXL"];
const PRESET_OS = ["OS"];

export default function ProductForm({ productId, initialData, brands }: ProductFormProps) {
  const router = useRouter();
  const { showToast } = useToast();
  
  // State variables
  const [name, setName] = useState(initialData?.name || "");
  const [slug, setSlug] = useState(initialData?.slug || "");
  const [brandName, setBrandName] = useState(initialData?.brandName || "");
  const [isNewBrand, setIsNewBrand] = useState(false);
  const [newBrandName, setNewBrandName] = useState("");
  const [description, setDescription] = useState(initialData?.description || "");
  const [basePrice, setBasePrice] = useState(initialData?.basePrice ? String(initialData.basePrice) : "");
  const [variants, setVariants] = useState<VariantInput[]>(initialData?.variants || []);
  const [status, setStatus] = useState("active");
  const [category, setCategory] = useState("FOOTWEAR");
  const [color, setColor] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [showSizeModal, setShowSizeModal] = useState(false);
  const [customSizeInput, setCustomSizeInput] = useState("");
  const [activeVariantType, setActiveVariantType] = useState("Size");

  // Local storage synced lists
  const [localBrands, setLocalBrands] = useState<{name: string, slug: string}[]>([]);
  const [localCategories, setLocalCategories] = useState<{name: string, slug: string}[]>([]);
  const [localColors, setLocalColors] = useState<{name: string, hex: string}[]>([]);
  const [localVariants, setLocalVariants] = useState<{name: string, type?: string, values?: string[]}[]>([]);
  
  useEffect(() => {
    try {
      const storedBrands = localStorage.getItem("store_brands");
      if (storedBrands) setLocalBrands(JSON.parse(storedBrands));
      
      const storedCats = localStorage.getItem("store_categories");
      if (storedCats) setLocalCategories(JSON.parse(storedCats));
      
      const storedColors = localStorage.getItem("store_colors");
      if (storedColors) setLocalColors(JSON.parse(storedColors));
      
      const storedVars = localStorage.getItem("store_variants");
      if (storedVars) setLocalVariants(JSON.parse(storedVars));
    } catch (e) {}
  }, []);

  // Gallery-specific states
  const [primaryImage, setPrimaryImage] = useState<string>(initialData?.imageUrl || "");
  const [allImages, setAllImages] = useState<string[]>(() => {
    const list: string[] = [];
    if (initialData?.imageUrl) {
      list.push(initialData.imageUrl);
    }
    if (initialData?.images) {
      initialData.images.forEach(img => {
        if (!list.includes(img)) {
          list.push(img);
        }
      });
    }
    return list;
  });
  const [newImageUrl, setNewImageUrl] = useState("");
  const [uploading, setUploading] = useState(false);

  async function handleFileUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await uploadImage(formData);
      if (res.success && res.url) {
        const updated = [...allImages, res.url];
        setAllImages(updated);
        if (!primaryImage) {
          setPrimaryImage(res.url);
        }
        showToast("Image uploaded successfully", "success");
      } else {
        showToast(res.error || "Upload failed", "warning");
      }
    } catch (err: any) {
      showToast(err.message || "Error uploading image", "warning");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  }

  function slugFromName(value: string) {
    return value
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");
  }

  function addPresetSizes(presets: string[]) {
    const newVariants = [...variants];
    for (const size of presets) {
      if (!newVariants.some(v => v.sizeEu.toUpperCase() === size.toUpperCase())) {
        newVariants.push({ sizeEu: size, stock: 0 });
      }
    }
    setVariants(newVariants);
    showToast(`${presets.length} sizes added to draft list`, "success");
  }

  function submitCustomSize() {
    const size = customSizeInput.trim().toUpperCase();
    if (!size) {
      showToast("Please enter a size.", "warning");
      return;
    }
    if (variants.some(v => v.sizeEu.toUpperCase() === size)) {
      showToast("Size already exists.", "warning");
      setCustomSizeInput("");
      return;
    }
    setVariants([...variants, { sizeEu: size, stock: 0 }]);
    setShowSizeModal(false);
    setCustomSizeInput("");
    showToast(`Size ${size} added.`, "success");
  }

  function removeVariant(index: number) {
    setVariants(variants.filter((_, i) => i !== index));
  }

  function updateVariantStock(index: number, stock: number) {
    const next = [...variants];
    next[index].stock = Math.max(0, stock);
    setVariants(next);
  }

  function addImage() {
    const url = newImageUrl.trim();
    if (!url) {
      showToast("Please enter an image URL.", "warning");
      return;
    }
    if (allImages.includes(url)) {
      showToast("Image URL is already in the list.", "warning");
      setNewImageUrl("");
      return;
    }
    const updated = [...allImages, url];
    setAllImages(updated);
    if (!primaryImage) {
      setPrimaryImage(url);
    }
    setNewImageUrl("");
    showToast("Image added to gallery", "success");
  }

  function removeImage(url: string) {
    const updated = allImages.filter(img => img !== url);
    setAllImages(updated);
    if (primaryImage === url) {
      setPrimaryImage(updated[0] || "");
    }
    showToast("Image removed from gallery", "success");
  }

  function makePrimary(url: string) {
    setPrimaryImage(url);
    showToast("Primary image updated", "success");
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setBusy(true);

    const activeBrand = isNewBrand ? newBrandName.trim() : brandName;

    if (!activeBrand) {
      setError("Please specify a brand.");
      setBusy(false);
      return;
    }

    if (variants.length === 0) {
      setError("Please add at least one variant size.");
      setBusy(false);
      return;
    }

    const payload = {
      name: name.trim(),
      slug: slug.trim(),
      brandName: activeBrand,
      description: description.trim(),
      imageUrl: primaryImage || "/images/products/placeholder.jpg",
      basePrice: parseFloat(basePrice) || 0,
      variants,
      images: allImages.filter(img => img !== primaryImage),
    };

    try {
      if (productId) {
        const res = await updateProduct(productId, payload);
        if (res.success) {
          showToast("Product updated successfully", "success");
          router.push("/products");
          router.refresh();
        }
      } else {
        const res = await addProduct(payload);
        if (res.success) {
          showToast("Product created successfully", "success");
          router.push("/products");
          router.refresh();
        }
      }
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Failed to save product.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="p-4 sm:p-6 lg:p-8 space-y-6 bg-[#F9F9F9] min-h-screen">
      {/* Header bar / Breadcrumb */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-[#E5E5E5] pb-5">
        <div className="space-y-1">
          <Link
            href="/products"
            className="group flex items-center gap-1 text-[10px] font-label font-bold text-[#888888] hover:text-[#0A0A0A] uppercase tracking-wider transition-colors"
          >
            <span className="material-symbols-outlined text-[14px] group-hover:-translate-x-0.5 transition-transform">
              arrow_back
            </span>
            Products list
          </Link>
          <h1 className="font-display text-3xl font-black uppercase tracking-tight text-[#0A0A0A]">
            {productId ? "EDIT PRODUCT" : "ADD PRODUCT"}
          </h1>
        </div>

        <div className="flex items-center gap-3 w-full sm:w-auto">
          <Link
            href="/products"
            className="flex-1 sm:flex-initial text-center border border-[#E5E5E5] hover:border-[#0A0A0A] bg-white text-[#0A0A0A] px-5 py-2.5 font-label text-[10px] tracking-wider uppercase font-bold transition-all"
          >
            Discard
          </Link>
          <button
            type="submit"
            disabled={busy}
            className="flex-1 sm:flex-initial bg-[#c8ff00] hover:bg-[#b5e600] text-[#0A0A0A] px-5 py-2.5 font-label text-[10px] tracking-wider uppercase font-black transition-all disabled:opacity-50"
          >
            {busy ? "SAVING..." : productId ? "SAVE CHANGES" : "SAVE PRODUCT"}
          </button>
        </div>
      </div>

      {error && (
        <div className="bg-red-50 border-l-4 border-red-500 text-red-700 text-xs p-4 rounded-none font-body">
          <p className="font-bold uppercase tracking-wider mb-1 text-[10px]">Error occurred</p>
          {error}
        </div>
      )}

      {/* Main Shopify Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column (2/3 width) - Title, Media, Pricing, Variants */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Card 1: Title & Description */}
          <div className="bg-white border border-[#E5E5E5] p-6 space-y-4">
            <div className="space-y-1">
              <label className="block font-label text-[9px] tracking-widest uppercase text-[#888888] font-bold">
                Title
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={e => {
                  const nextName = e.target.value;
                  setName(nextName);
                  if (!productId) {
                    setSlug(slugFromName(nextName));
                  }
                }}
                className="w-full bg-white border border-[#E5E5E5] focus:border-[#0A0A0A] px-3.5 py-2.5 text-sm focus:outline-none transition-colors text-[#0A0A0A]"
                placeholder="Short Sleeve Logo Tee"
              />
            </div>

            <div className="space-y-1">
              <label className="block font-label text-[9px] tracking-widest uppercase text-[#888888] font-bold">
                URL Handle (Slug)
              </label>
              <input
                type="text"
                required
                value={slug}
                onChange={e => setSlug(e.target.value)}
                className="w-full bg-[#FAFAFA] border border-[#E5E5E5] focus:border-[#0A0A0A] px-3.5 py-2.5 text-xs font-mono focus:outline-none transition-colors text-[#666666]"
                placeholder="short-sleeve-logo-tee"
              />
            </div>

            <div className="space-y-1">
              <label className="block font-label text-[9px] tracking-widest uppercase text-[#888888] font-bold">
                Description
              </label>
              <textarea
                rows={5}
                required
                value={description}
                onChange={e => setDescription(e.target.value)}
                className="w-full bg-white border border-[#E5E5E5] focus:border-[#0A0A0A] px-3.5 py-2.5 text-sm focus:outline-none transition-colors text-[#0A0A0A] font-body"
                placeholder="Write description copying details about fabric weight, model dimensions, fit guidelines..."
              />
            </div>
          </div>

          {/* Card 2: Media */}
          <div className="bg-white border border-[#E5E5E5] p-6 space-y-6">
            <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-3">
              <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[#0A0A0A]">
                Product Media Gallery
              </h3>
              <span className="font-label text-[10px] uppercase text-[#888888]">
                {allImages.length} {allImages.length === 1 ? "image" : "images"} uploaded
              </span>
            </div>

            {/* URL Adder Input Row */}
            <div className="flex gap-2">
              <div className="relative flex-1">
                <input
                  type="text"
                  value={newImageUrl}
                  onChange={e => setNewImageUrl(e.target.value)}
                  onKeyDown={e => e.key === "Enter" && (e.preventDefault(), addImage())}
                  className="w-full bg-[#FAFAFA] border border-[#E5E5E5] focus:border-[#0A0A0A] px-3.5 py-2 text-xs focus:outline-none transition-colors text-[#0A0A0A]"
                  placeholder="Paste Cloudinary URL or image address here..."
                />
              </div>
              <button
                type="button"
                onClick={addImage}
                className="bg-black hover:bg-[#222222] text-white text-[10px] font-label font-bold uppercase tracking-wider px-4 py-2 transition-colors whitespace-nowrap"
              >
                + Add Link
              </button>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="h-[1px] flex-1 bg-[#E5E5E5]" />
              <span className="font-label text-[10px] uppercase text-[#888888] font-bold">OR</span>
              <div className="h-[1px] flex-1 bg-[#E5E5E5]" />
            </div>

            {/* File Upload Row */}
            <div className="relative">
              <input 
                type="file" 
                accept="image/*" 
                onChange={handleFileUpload}
                disabled={uploading}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer disabled:cursor-not-allowed z-10"
              />
              <div className="border-2 border-dashed border-[#E5E5E5] hover:border-[#0A0A0A] bg-[#FAFAFA] py-6 flex flex-col items-center justify-center text-center transition-colors">
                 <span className="material-symbols-outlined text-[24px] text-[#0A0A0A] mb-2">upload</span>
                 <span className="font-label text-xs font-bold uppercase tracking-wider text-[#0A0A0A]">
                   {uploading ? "Uploading..." : "Upload from device"}
                 </span>
                 <span className="text-[10px] text-[#888888] mt-1 font-body uppercase tracking-wider">Click or drag & drop an image</span>
              </div>
            </div>

            {/* Image Grid */}
            {allImages.length === 0 ? (
              <div className="border border-dashed border-[#CCCCCC] bg-[#FAFAFA] py-12 flex flex-col items-center justify-center text-center">
                <span className="material-symbols-outlined text-[36px] text-[#888888] mb-2">
                  collections
                </span>
                <span className="font-display text-xs font-bold text-[#0A0A0A] uppercase tracking-wide">
                  No images added yet
                </span>
                <span className="font-label text-[9px] text-[#888888] uppercase tracking-wider mt-1">
                  Paste a URL link above to populate the image list
                </span>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {allImages.map((url, index) => {
                  const isPrimary = url === primaryImage;
                  return (
                    <div
                      key={url}
                      className={`relative group bg-[#FAFAFA] border transition-all aspect-square flex flex-col justify-between overflow-hidden ${
                        isPrimary
                          ? "border-[#c8ff00] ring-2 ring-[#c8ff00]/30 shadow-md"
                          : "border-[#E5E5E5] hover:border-[#888888]"
                      }`}
                    >
                      {/* Image Preview Container */}
                      <div className="flex-1 p-2 flex items-center justify-center overflow-hidden bg-white">
                        <img
                          src={url}
                          alt={`Gallery photo ${index + 1}`}
                          className="max-h-full max-w-full object-contain"
                        />
                      </div>

                      {/* Primary Indicator Badge */}
                      {isPrimary && (
                        <div className="absolute top-2 left-2 bg-[#c8ff00] text-[#0A0A0A] font-label text-[8px] font-black uppercase px-2 py-0.5 tracking-wider shadow-sm flex items-center gap-1 z-20">
                          <span className="material-symbols-outlined text-[10px] font-black">done</span>
                          Primary
                        </div>
                      )}

                      {/* Bottom Action overlay (hover/always active on mobile) */}
                      <div className="border-t border-[#E5E5E5] bg-white p-1.5 flex justify-between items-center gap-1 z-10">
                        {isPrimary ? (
                          <span className="text-[8px] font-label font-bold text-[#888888] uppercase tracking-wider pl-1">
                            Cover Image
                          </span>
                        ) : (
                          <button
                            type="button"
                            onClick={() => makePrimary(url)}
                            className="text-[8px] font-label font-bold text-[#0A0A0A] hover:underline uppercase tracking-wider pl-1 text-left transition-colors"
                          >
                            Set Primary
                          </button>
                        )}
                        
                        <button
                          type="button"
                          onClick={() => removeImage(url)}
                          className="text-red-500 hover:text-red-700 flex items-center p-1 rounded-sm hover:bg-red-50 transition-colors"
                          title="Delete image"
                        >
                          <span className="material-symbols-outlined text-[14px]">delete</span>
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Card 3: Pricing */}
          <div className="bg-white border border-[#E5E5E5] p-6 space-y-4">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[#0A0A0A]">
              Pricing Model
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="block font-label text-[9px] tracking-widest uppercase text-[#888888] font-bold">
                  Retail Price (JOD)
                </label>
                <div className="relative flex items-center">
                  <span className="absolute left-3 font-mono text-xs text-[#888888] pointer-events-none">
                    JOD
                  </span>
                  <input
                    type="number"
                    step="0.01"
                    required
                    value={basePrice}
                    onChange={e => setBasePrice(e.target.value)}
                    className="w-full bg-white border border-[#E5E5E5] focus:border-[#0A0A0A] pl-12 pr-3 py-2 text-sm focus:outline-none transition-colors text-[#0A0A0A] font-mono"
                    placeholder="0.00"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="block font-label text-[9px] tracking-widest uppercase text-[#888888] font-bold">
                  Compare At Price (JOD)
                </label>
                <div className="relative flex items-center">
                  <span className="absolute left-3 font-mono text-xs text-[#888888] pointer-events-none">
                    JOD
                  </span>
                  <input
                    type="text"
                    disabled
                    className="w-full bg-[#FAFAFA] border border-[#E5E5E5] pl-12 pr-3 py-2 text-sm focus:outline-none text-[#888888] font-mono"
                    placeholder="—"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Card 4: Product Variants */}
          <div className="bg-white border border-[#E5E5E5] p-6 space-y-6">
            <div className="flex justify-between items-center border-b border-[#E5E5E5] pb-3">
              <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[#0A0A0A]">
                Product Variants
              </h3>
              <button
                type="button"
                onClick={() => setShowSizeModal(true)}
                className="bg-[#0A0A0A] text-white hover:bg-[#222222] font-label text-[9px] uppercase tracking-wider font-bold px-3 py-1.5 transition-all"
              >
                + Add {activeVariantType}
              </button>
            </div>

            {/* Select Variant Type */}
            <div className="space-y-2">
              <span className="block font-label text-[9px] tracking-widest uppercase text-[#888888] font-bold">
                Select Variant Type
              </span>
              <div className="flex flex-wrap gap-2">
                {(localVariants.length > 0 ? localVariants : [{ name: "Size" }]).map(v => (
                  <button
                    key={v.name}
                    type="button"
                    onClick={() => setActiveVariantType(v.name)}
                    className={`border px-3.5 py-1.5 font-label text-[9px] tracking-wider uppercase font-bold transition-colors ${
                      activeVariantType === v.name
                        ? "border-[#0A0A0A] bg-[#0A0A0A] text-white"
                        : "border-[#E5E5E5] hover:border-[#0A0A0A] bg-white text-[#0A0A0A]"
                    }`}
                  >
                    {v.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Variant Draft List Grid */}
            <div className="space-y-3">
              <span className="block font-label text-[9px] tracking-widest uppercase text-[#888888] font-bold">
                Active {activeVariantType} List ({variants.length})
              </span>

              {variants.length === 0 ? (
                <div className="text-center py-8 border border-dashed border-[#CCCCCC] text-[#888888] text-xs font-body">
                  No options added yet for {activeVariantType}. Click the add button above.
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-h-[300px] overflow-y-auto pr-1">
                  {variants.map((v, i) => (
                    <div
                      key={v.sizeEu}
                      className="flex items-center justify-between border border-[#E5E5E5] p-3 bg-[#FAFAFA]"
                    >
                      <span className="font-mono text-sm font-black text-[#0A0A0A] truncate pr-2">
                        {v.sizeEu}
                      </span>
                      
                      <div className="flex items-center gap-3 flex-shrink-0">
                        <span className="font-label text-[9px] tracking-wider text-[#888888] font-bold">
                          STOCK:
                        </span>
                        <input
                          type="number"
                          required
                          min="0"
                          value={v.stock}
                          onChange={e => updateVariantStock(i, parseInt(e.target.value) || 0)}
                          className="w-16 bg-white border border-[#E5E5E5] focus:border-[#0A0A0A] px-2 py-1 text-center font-mono text-xs focus:outline-none"
                        />
                        <button
                          type="button"
                          onClick={() => removeVariant(i)}
                          className="text-red-500 hover:text-red-700 font-label text-[9px] tracking-wider uppercase font-bold"
                        >
                          REMOVE
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

        </div>

        {/* Right Column (1/3 width) - Status, Organization */}
        <div className="space-y-6">
          
          {/* Card 5: Status Option */}
          <div className="bg-white border border-[#E5E5E5] p-6 space-y-4">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[#0A0A0A]">
              Status
            </h3>
            
            <div className="relative">
              <select
                value={status}
                onChange={e => setStatus(e.target.value)}
                className="w-full bg-white border border-[#E5E5E5] focus:border-[#0A0A0A] px-3.5 py-2.5 text-xs font-label uppercase tracking-widest font-bold text-[#0A0A0A] appearance-none"
              >
                <option value="active">Active (Visible)</option>
                <option value="draft">Draft (Hidden)</option>
              </select>
            </div>
            
            <p className="text-[10px] text-[#888888] leading-relaxed uppercase">
              Control availability. Draft products are not browsable by store customers.
            </p>
          </div>

          {/* Card 6: Organization */}
          <div className="bg-white border border-[#E5E5E5] p-6 space-y-5">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[#0A0A0A]">
              Organization
            </h3>

            {/* Brand section */}
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <label className="block font-label text-[9px] tracking-widest uppercase text-[#888888] font-bold">
                  Brand / Vendor
                </label>
                <button
                  type="button"
                  onClick={() => setIsNewBrand(!isNewBrand)}
                  className="font-label text-[9px] text-white bg-black px-2 py-0.5 font-bold uppercase tracking-wider hover:opacity-85"
                >
                  {isNewBrand ? "EXISTING" : "+ NEW BRAND"}
                </button>
              </div>

              {isNewBrand ? (
                <input
                  type="text"
                  required
                  value={newBrandName}
                  onChange={e => setNewBrandName(e.target.value)}
                  className="w-full bg-white border border-[#E5E5E5] focus:border-[#0A0A0A] px-3.5 py-2.5 text-sm focus:outline-none transition-colors text-[#0A0A0A]"
                  placeholder="Enter brand name"
                />
              ) : (
                <div className="relative">
                  <select
                    required
                    value={brandName}
                    onChange={e => setBrandName(e.target.value)}
                    className="w-full bg-white border border-[#E5E5E5] focus:border-[#0A0A0A] px-3.5 py-2.5 text-xs font-label uppercase tracking-widest text-[#0A0A0A] appearance-none"
                  >
                    <option value="">SELECT BRAND</option>
                    {(localBrands.length > 0 ? localBrands : brands).map((b: any) => (
                      <option key={b.name} value={b.name}>
                        {b.name.toUpperCase()}
                      </option>
                    ))}
                  </select>
                </div>
              )}
            </div>

            {/* Category section */}
            <div className="space-y-2">
              <label className="block font-label text-[9px] tracking-widest uppercase text-[#888888] font-bold">
                Category
              </label>
              <div className="relative">
                <select
                  value={category}
                  onChange={e => setCategory(e.target.value)}
                  className="w-full bg-white border border-[#E5E5E5] focus:border-[#0A0A0A] px-3.5 py-2.5 text-xs font-label uppercase tracking-widest text-[#0A0A0A] appearance-none"
                >
                  {localCategories.length > 0 ? (
                    localCategories.map(c => (
                      <option key={c.slug || c.name} value={c.name.toUpperCase()}>{c.name.toUpperCase()}</option>
                    ))
                  ) : (
                    <>
                      <option value="FOOTWEAR">FOOTWEAR</option>
                      <option value="APPAREL">APPAREL</option>
                      <option value="ACCESSORIES">ACCESSORIES</option>
                    </>
                  )}
                </select>
              </div>
            </div>

            {/* Color section */}
            <div className="space-y-2">
              <label className="block font-label text-[9px] tracking-widest uppercase text-[#888888] font-bold">
                Color
              </label>
              <div className="relative">
                <select
                  value={color}
                  onChange={e => setColor(e.target.value)}
                  className="w-full bg-white border border-[#E5E5E5] focus:border-[#0A0A0A] px-3.5 py-2.5 text-xs font-label uppercase tracking-widest text-[#0A0A0A] appearance-none"
                >
                  <option value="">NO SPECIFIC COLOR</option>
                  {localColors.map(c => (
                    <option key={c.name} value={c.name.toUpperCase()}>{c.name.toUpperCase()}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Collection tags info placeholder */}
            <div className="pt-2 border-t border-[#FAFAFA]">
              <span className="block font-label text-[9px] tracking-widest uppercase text-[#888888] font-bold mb-1">
                Automatic collections
              </span>
              <p className="text-[9px] text-[#888888] uppercase tracking-wider">
                Product will be automatically included in its brand collection list page.
              </p>
            </div>
          </div>

        </div>

      </div>

      {/* Modal for adding custom variant option */}
      {showSizeModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <div className="bg-white border border-[#E5E5E5] rounded-none shadow-lg max-w-sm w-full p-8 space-y-4">
            <div>
              <h3 className="font-display text-lg font-bold text-[#0A0A0A] uppercase">
                Add {activeVariantType} Option
              </h3>
              <p className="text-[11px] text-[#888888] uppercase tracking-wider font-body">
                Specify a custom value for {activeVariantType} (e.g. Red, XL, 42.5).
              </p>
            </div>
            {activeVariantType.toLowerCase() === "color" && localColors.length > 0 ? (
              <select
                value={customSizeInput}
                onChange={e => setCustomSizeInput(e.target.value)}
                autoFocus
                className="w-full bg-white border border-[#E5E5E5] focus:border-[#0A0A0A] px-4 py-3 text-sm focus:outline-none transition-colors text-[#0A0A0A] appearance-none"
              >
                <option value="">Select a color...</option>
                {localColors.map(c => (
                  <option key={c.name} value={c.name.toUpperCase()}>{c.name.toUpperCase()}</option>
                ))}
              </select>
            ) : (() => {
              const activeConfig = localVariants.find(v => v.name === activeVariantType);
              if (activeConfig && activeConfig.values && activeConfig.values.length > 0) {
                return (
                  <select
                    value={customSizeInput}
                    onChange={e => setCustomSizeInput(e.target.value)}
                    autoFocus
                    className="w-full bg-white border border-[#E5E5E5] focus:border-[#0A0A0A] px-4 py-3 text-sm focus:outline-none transition-colors text-[#0A0A0A] appearance-none"
                  >
                    <option value="">Select {activeVariantType}...</option>
                    {activeConfig.values.map(val => (
                      <option key={val} value={val.toUpperCase()}>{val.toUpperCase()}</option>
                    ))}
                  </select>
                );
              }
              return (
                <input
                  type="text"
                  value={customSizeInput}
                  onChange={e => setCustomSizeInput(e.target.value)}
                  onKeyDown={e => e.key === "Enter" && submitCustomSize()}
                  placeholder="e.g. Value"
                  autoFocus
                  className="w-full bg-white border border-[#E5E5E5] focus:border-[#0A0A0A] px-4 py-3 text-sm focus:outline-none transition-colors text-[#0A0A0A]"
                />
              );
            })()}
            <div className="flex gap-3 justify-end pt-2">
              <button
                type="button"
                onClick={() => {
                  setShowSizeModal(false);
                  setCustomSizeInput("");
                }}
                className="border border-[#E5E5E5] hover:border-[#0A0A0A] bg-white text-[#0A0A0A] px-5 py-2.5 font-label text-xs tracking-wider uppercase transition-colors font-semibold"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={submitCustomSize}
                className="bg-[#0A0A0A] hover:bg-[#222222] text-white px-5 py-2.5 font-label text-xs tracking-wider uppercase font-bold transition-all"
              >
                Add Option
              </button>
            </div>
          </div>
        </div>
      )}
    </form>
  );
}
