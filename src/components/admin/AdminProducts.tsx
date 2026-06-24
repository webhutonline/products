import { useEffect, useRef, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { ClipboardPaste, PackageCheck, PackageX, Plus, Trash2, Upload, X } from "lucide-react";

type Row = {
  id: string;
  name: string;
  category: string;
  validity?: string;
  price?: string | null;
  photo_url?: string | null;
  sort_order: number;
  is_active: boolean;
  in_stock: boolean;
};

export default function AdminProducts({
  table,
  hasValidity,
}: {
  table: "subscription_products" | "non_sub_products";
  hasValidity: boolean;
}) {
  const [rows, setRows] = useState<Row[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [editing, setEditing] = useState<Row | null>(null);
  const [showForm, setShowForm] = useState(false);

  async function load() {
    setLoading(true);
    const { data, error } = await supabase
      .from(table)
      .select("*")
      .order("category")
      .order("sort_order");
    if (error) toast.error(error.message);
    else setRows((data ?? []) as Row[]);
    setLoading(false);
  }

  useEffect(() => {
    load();
  }, [table]);

  const categories = ["All", ...Array.from(new Set(rows.map((r) => r.category))).sort()];
  const filtered = rows.filter(
    (r) =>
      (categoryFilter === "All" || r.category === categoryFilter) &&
      (search === "" || r.name.toLowerCase().includes(search.toLowerCase())),
  );

  async function handleDelete(id: string) {
    if (!confirm("Delete this product?")) return;
    const { error } = await supabase.from(table).delete().eq("id", id);
    if (error) toast.error(error.message);
    else {
      toast.success("Deleted");
      load();
    }
  }

  async function uploadAndSetPhoto(row: Row, file: File) {
    const ext = file.name.split(".").pop() || "png";
    const path = `${table}/${crypto.randomUUID()}.${ext}`;
    const up = await supabase.storage.from("product-photos").upload(path, file, { cacheControl: "31536000", upsert: false });
    if (up.error) { toast.error(up.error.message); return; }
    const { error } = await supabase.from(table).update({ photo_url: path }).eq("id", row.id);
    if (error) { toast.error(error.message); return; }
    toast.success(`Photo set for ${row.name}`);
    load();
  }

  async function handlePasteForRow(row: Row) {
    try {
      if (!navigator.clipboard?.read) {
        toast.error("Browser এ clipboard read support নেই। Edit খুলে Ctrl+V করুন।");
        return;
      }
      const items = await navigator.clipboard.read();
      for (const item of items) {
        const imgType = item.types.find((t) => t.startsWith("image/"));
        if (imgType) {
          const blob = await item.getType(imgType);
          const file = new File([blob], `paste.${imgType.split("/")[1] || "png"}`, { type: imgType });
          await uploadAndSetPhoto(row, file);
          return;
        }
      }
      toast.error("Clipboard এ কোনো image নেই। প্রথমে image copy করুন।");
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Paste failed — permission দিন।");
    }
  }


  return (
    <div>
      <div className="flex flex-wrap gap-3 items-center mb-4">
        <input
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1 min-w-[200px] px-3 py-2 rounded bg-white/10 border border-white/15 text-white outline-none focus:border-purple-400"
        />
        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="px-3 py-2 rounded bg-white/10 border border-white/15 text-white outline-none"
        >
          {categories.map((c) => (
            <option key={c} value={c} className="bg-[#0a1628]">
              {c}
            </option>
          ))}
        </select>
        <button
          onClick={() => {
            setEditing(null);
            setShowForm(true);
          }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded bg-purple-600 hover:bg-purple-500 font-semibold"
        >
          <Plus size={16} /> Add New
        </button>
      </div>

      <div className="text-sm text-white/60 mb-3">
        {filtered.length} / {rows.length} products
      </div>

      {loading ? (
        <div className="text-white/60">Loading...</div>
      ) : (
        <div className="overflow-x-auto rounded border border-white/10">
          <table className="w-full text-sm">
            <thead className="bg-white/5">
              <tr className="text-left">
                <th className="p-3">Photo</th>
                <th className="p-3">Name</th>
                <th className="p-3">Category</th>
                {hasValidity && <th className="p-3">Validity</th>}
                <th className="p-3">Price</th>
                <th className="p-3">Stock</th>
                <th className="p-3">Active</th>
                <th className="p-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((r) => (
                <tr key={r.id} className="border-t border-white/10 hover:bg-white/5">
                  <td className="p-3">
                    {r.photo_url ? (
                      <PhotoThumb path={r.photo_url} />
                    ) : (
                      <div className="w-10 h-10 rounded bg-white/10" />
                    )}
                  </td>
                  <td className="p-3 font-medium">{r.name}</td>
                  <td className="p-3 text-white/70">{r.category}</td>
                  {hasValidity && <td className="p-3 text-white/70">{r.validity}</td>}
                  <td className="p-3 text-white/70">{r.price ?? "—"}</td>
                  <td className="p-3">
                    <button
                      onClick={async () => {
                        const { error } = await supabase.from(table).update({ in_stock: !r.in_stock }).eq("id", r.id);
                        if (error) toast.error(error.message); else { toast.success(!r.in_stock ? "In Stock" : "Out of Stock"); load(); }
                      }}
                      className={`px-2 py-0.5 rounded-full text-[11px] font-semibold ${r.in_stock ? "bg-emerald-500/20 text-emerald-300 border border-emerald-400/30" : "bg-red-500/20 text-red-300 border border-red-400/30"}`}
                    >
                      {r.in_stock ? "In Stock" : "Out of Stock"}
                    </button>
                  </td>
                  <td className="p-3">{r.is_active ? "✓" : "✗"}</td>
                  <td className="p-3 text-right whitespace-nowrap">
                    <button
                      title={r.in_stock ? "Mark Out of Stock" : "Mark In Stock"}
                      onClick={async () => {
                        const { error } = await supabase.from(table).update({ in_stock: !r.in_stock }).eq("id", r.id);
                        if (error) toast.error(error.message); else { toast.success(!r.in_stock ? "In Stock" : "Out of Stock"); load(); }
                      }}
                      className={`px-2 py-1 ${r.in_stock ? "text-emerald-300 hover:text-emerald-200" : "text-red-300 hover:text-red-200"}`}
                    >
                      {r.in_stock ? <PackageCheck size={16} className="inline" /> : <PackageX size={16} className="inline" />}
                    </button>
                    <button
                      title="Paste image from clipboard"
                      onClick={() => handlePasteForRow(r)}
                      className="px-2 py-1 text-cyan-300 hover:text-cyan-200"
                    >
                      <ClipboardPaste size={16} className="inline" />
                    </button>
                    <button
                      onClick={() => {
                        setEditing(r);
                        setShowForm(true);
                      }}
                      className="px-2 py-1 text-purple-300 hover:text-purple-200"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(r.id)}
                      className="px-2 py-1 text-red-400 hover:text-red-300"
                    >
                      <Trash2 size={16} className="inline" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {showForm && (
        <ProductForm
          table={table}
          hasValidity={hasValidity}
          row={editing}
          onClose={() => {
            setShowForm(false);
            setEditing(null);
          }}
          onSaved={() => {
            setShowForm(false);
            setEditing(null);
            load();
          }}
          categories={categories.filter((c) => c !== "All")}
        />
      )}
    </div>
  );
}

function PhotoThumb({ path }: { path: string }) {
  const [url, setUrl] = useState<string>("");
  useEffect(() => {
    if (path.startsWith("http")) {
      setUrl(path);
      return;
    }
    supabase.storage
      .from("product-photos")
      .createSignedUrl(path, 3600)
      .then(({ data }) => setUrl(data?.signedUrl ?? ""));
  }, [path]);
  return url ? <img src={url} alt="" className="w-10 h-10 object-cover rounded" /> : <div className="w-10 h-10 rounded bg-white/10" />;
}

function ProductForm({
  table,
  hasValidity,
  row,
  onClose,
  onSaved,
  categories,
}: {
  table: "subscription_products" | "non_sub_products";
  hasValidity: boolean;
  row: Row | null;
  onClose: () => void;
  onSaved: () => void;
  categories: string[];
}) {
  const [name, setName] = useState(row?.name ?? "");
  const [category, setCategory] = useState(row?.category ?? categories[0] ?? "");
  const [newCategory, setNewCategory] = useState("");
  const [validity, setValidity] = useState(row?.validity ?? "Unlimited");
  const [price, setPrice] = useState(row?.price ?? "");
  const [photoPath, setPhotoPath] = useState(row?.photo_url ?? "");
  const [isActive, setIsActive] = useState(row?.is_active ?? true);
  const [inStock, setInStock] = useState(row?.in_stock ?? true);
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  async function handleUpload(file: File) {
    setUploading(true);
    try {
      const ext = file.name.split(".").pop();
      const path = `${table}/${crypto.randomUUID()}.${ext}`;
      const { error } = await supabase.storage.from("product-photos").upload(path, file, {
        cacheControl: "31536000",
        upsert: false,
      });
      if (error) throw error;
      setPhotoPath(path);
      toast.success("Photo uploaded");
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Upload failed");
    } finally {
      setUploading(false);
    }
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    const finalCategory = newCategory.trim() || category;
    const common = {
      name: name.trim(),
      category: finalCategory,
      price: price.trim() || null,
      photo_url: photoPath || null,
      is_active: isActive,
      in_stock: inStock,
    };

    let error;
    if (table === "subscription_products") {
      const res = row
        ? await supabase.from("subscription_products").update(common).eq("id", row.id)
        : await supabase.from("subscription_products").insert(common);
      error = res.error;
    } else {
      const payload = { ...common, validity: validity.trim() || "Unlimited" };
      const res = row
        ? await supabase.from("non_sub_products").update(payload).eq("id", row.id)
        : await supabase.from("non_sub_products").insert(payload);
      error = res.error;
    }
    setSaving(false);
    if (error) { toast.error(error.message); return; }
    toast.success("Saved");
    onSaved();
  }

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center p-4 z-50" onClick={onClose}>
      <div onClick={(e) => e.stopPropagation()} className="bg-[#0a1628] border border-white/15 rounded-xl p-6 w-full max-w-lg max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold">{row ? "Edit" : "Add"} Product</h2>
          <button onClick={onClose}><X /></button>
        </div>
        <form onSubmit={handleSave} className="space-y-3">
          <div>
            <label className="text-sm text-white/70">Name *</label>
            <input required value={name} onChange={(e) => setName(e.target.value)} maxLength={200}
              className="mt-1 w-full px-3 py-2 rounded bg-white/10 border border-white/15 outline-none" />
          </div>
          <div>
            <label className="text-sm text-white/70">Category *</label>
            <select value={category} onChange={(e) => setCategory(e.target.value)}
              className="mt-1 w-full px-3 py-2 rounded bg-white/10 border border-white/15 outline-none">
              {categories.map((c) => <option key={c} value={c} className="bg-[#0a1628]">{c}</option>)}
            </select>
            <input value={newCategory} onChange={(e) => setNewCategory(e.target.value)} placeholder="OR type new category"
              className="mt-2 w-full px-3 py-2 rounded bg-white/10 border border-white/15 outline-none text-sm" />
          </div>
          {hasValidity && (
            <div>
              <label className="text-sm text-white/70">Validity</label>
              <input value={validity} onChange={(e) => setValidity(e.target.value)} maxLength={100}
                className="mt-1 w-full px-3 py-2 rounded bg-white/10 border border-white/15 outline-none" />
            </div>
          )}
          <div>
            <label className="text-sm text-white/70">Price (optional, e.g. ৳৪৯৯)</label>
            <input value={price} onChange={(e) => setPrice(e.target.value)} maxLength={50}
              className="mt-1 w-full px-3 py-2 rounded bg-white/10 border border-white/15 outline-none" />
          </div>
          <div>
            <label className="text-sm text-white/70">Photo</label>
            <div
              className="mt-1 flex items-center gap-3 p-2 rounded border border-dashed border-white/15 focus-within:border-purple-400"
              onPaste={(e) => {
                const item = Array.from(e.clipboardData.items).find((i) => i.type.startsWith("image/"));
                if (item) {
                  const f = item.getAsFile();
                  if (f) { e.preventDefault(); handleUpload(f); }
                }
              }}
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                const f = e.dataTransfer.files?.[0];
                if (f && f.type.startsWith("image/")) { e.preventDefault(); handleUpload(f); }
              }}
            >
              {photoPath && <PhotoThumb path={photoPath} />}
              <div className="flex-1 flex flex-wrap items-center gap-2">
                <button type="button" onClick={() => fileRef.current?.click()} disabled={uploading}
                  className="inline-flex items-center gap-2 px-3 py-2 rounded bg-white/10 hover:bg-white/20 text-sm">
                  <Upload size={14} /> {uploading ? "Uploading..." : photoPath ? "Replace" : "Upload"}
                </button>
                <input
                  type="text"
                  placeholder="Paste image here (Ctrl+V) or image URL"
                  className="flex-1 min-w-[160px] px-2 py-1.5 rounded bg-white/5 border border-white/10 text-xs outline-none focus:border-purple-400"
                  onPaste={(e) => {
                    const item = Array.from(e.clipboardData.items).find((i) => i.type.startsWith("image/"));
                    if (item) {
                      const f = item.getAsFile();
                      if (f) { e.preventDefault(); handleUpload(f); }
                    }
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      const url = (e.target as HTMLInputElement).value.trim();
                      if (url.startsWith("http")) {
                        setPhotoPath(url);
                        (e.target as HTMLInputElement).value = "";
                        toast.success("Image URL set");
                      }
                    }
                  }}
                />
                {photoPath && (
                  <button type="button" onClick={() => setPhotoPath("")} className="text-red-400 text-sm">Remove</button>
                )}
              </div>
              <input ref={fileRef} type="file" accept="image/*" className="hidden"
                onChange={(e) => { const f = e.target.files?.[0]; if (f) handleUpload(f); }} />
            </div>
            <p className="mt-1 text-[11px] text-white/40">Tip: Google image-এ right-click → "Copy image" → এই box-এ Ctrl+V। অথবা image URL paste করে Enter চাপুন।</p>
          </div>

          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={isActive} onChange={(e) => setIsActive(e.target.checked)} />
            Active (visible on site)
          </label>
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={inStock} onChange={(e) => setInStock(e.target.checked)} />
            In Stock (uncheck to show "Out of Stock" on site)
          </label>
          <div className="flex gap-2 pt-2">
            <button type="submit" disabled={saving}
              className="flex-1 py-2 rounded bg-purple-600 hover:bg-purple-500 font-semibold disabled:opacity-50">
              {saving ? "Saving..." : "Save"}
            </button>
            <button type="button" onClick={onClose} className="px-4 py-2 rounded bg-white/10 hover:bg-white/20">Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
}
