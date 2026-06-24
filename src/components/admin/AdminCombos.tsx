import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { Plus, Trash2, X } from "lucide-react";

type Combo = {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  audience: string;
  items: string[];
  original_price: string;
  combo_price: string;
  savings: string;
  accent: string;
  badge: string | null;
  sort_order: number;
  is_active: boolean;
};

export default function AdminCombos() {
  const [rows, setRows] = useState<Combo[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<Combo | null>(null);
  const [showForm, setShowForm] = useState(false);

  async function load() {
    setLoading(true);
    const { data, error } = await supabase.from("combos").select("*").order("sort_order");
    if (error) toast.error(error.message);
    else setRows((data ?? []) as Combo[]);
    setLoading(false);
  }
  useEffect(() => { load(); }, []);

  async function handleDelete(id: string) {
    if (!confirm("Delete this combo?")) return;
    const { error } = await supabase.from("combos").delete().eq("id", id);
    if (error) toast.error(error.message);
    else { toast.success("Deleted"); load(); }
  }

  return (
    <div>
      <button onClick={() => { setEditing(null); setShowForm(true); }}
        className="inline-flex items-center gap-2 px-4 py-2 rounded bg-purple-600 hover:bg-purple-500 font-semibold mb-4">
        <Plus size={16} /> Add Combo
      </button>
      {loading ? <div className="text-white/60">Loading...</div> : (
        <div className="grid gap-3">
          {rows.map((c) => (
            <div key={c.id} className="border border-white/10 rounded-lg p-4 flex items-start justify-between gap-4 bg-white/5">
              <div className="flex-1 min-w-0">
                <div className="font-bold">{c.name} <span className="text-white/40 text-xs">({c.slug})</span></div>
                <div className="text-sm text-white/60 mt-1">{c.tagline}</div>
                <div className="text-sm mt-2"><span className="line-through text-white/40">{c.original_price}</span> → <span className="text-purple-300 font-semibold">{c.combo_price}</span> <span className="text-emerald-400 text-xs">({c.savings})</span></div>
                <div className="text-xs text-white/50 mt-1">Items: {c.items.join(", ")}</div>
              </div>
              <div className="flex flex-col gap-1">
                <button onClick={() => { setEditing(c); setShowForm(true); }} className="text-purple-300 hover:text-purple-200 text-sm">Edit</button>
                <button onClick={() => handleDelete(c.id)} className="text-red-400 hover:text-red-300 text-sm"><Trash2 size={14} className="inline" /></button>
              </div>
            </div>
          ))}
        </div>
      )}
      {showForm && (
        <ComboForm combo={editing} onClose={() => { setShowForm(false); setEditing(null); }} onSaved={() => { setShowForm(false); setEditing(null); load(); }} />
      )}
    </div>
  );
}

function ComboForm({ combo, onClose, onSaved }: { combo: Combo | null; onClose: () => void; onSaved: () => void }) {
  const [slug, setSlug] = useState(combo?.slug ?? "");
  const [name, setName] = useState(combo?.name ?? "");
  const [tagline, setTagline] = useState(combo?.tagline ?? "");
  const [audience, setAudience] = useState(combo?.audience ?? "");
  const [itemsStr, setItemsStr] = useState((combo?.items ?? []).join(", "));
  const [originalPrice, setOriginalPrice] = useState(combo?.original_price ?? "");
  const [comboPrice, setComboPrice] = useState(combo?.combo_price ?? "");
  const [savings, setSavings] = useState(combo?.savings ?? "");
  const [accent, setAccent] = useState(combo?.accent ?? "purple");
  const [badge, setBadge] = useState(combo?.badge ?? "");
  const [isActive, setIsActive] = useState(combo?.is_active ?? true);
  const [saving, setSaving] = useState(false);

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    const payload = {
      slug: slug.trim(),
      name: name.trim(),
      tagline: tagline.trim(),
      audience: audience.trim(),
      items: itemsStr.split(",").map((s) => s.trim()).filter(Boolean),
      original_price: originalPrice.trim(),
      combo_price: comboPrice.trim(),
      savings: savings.trim(),
      accent: accent.trim() || "purple",
      badge: badge.trim() || null,
      is_active: isActive,
    };
    const op = combo
      ? supabase.from("combos").update(payload).eq("id", combo.id)
      : supabase.from("combos").insert(payload);
    const { error } = await op;
    setSaving(false);
    if (error) { toast.error(error.message); return; }
    toast.success("Saved"); onSaved();
  }

  const inp = "mt-1 w-full px-3 py-2 rounded bg-white/10 border border-white/15 outline-none";
  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center p-4 z-50" onClick={onClose}>
      <div onClick={(e) => e.stopPropagation()} className="bg-[#0a1628] border border-white/15 rounded-xl p-6 w-full max-w-lg max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between mb-4"><h2 className="text-xl font-bold">{combo ? "Edit" : "Add"} Combo</h2><button onClick={onClose}><X /></button></div>
        <form onSubmit={handleSave} className="space-y-3 text-sm">
          <div><label className="text-white/70">Slug *</label><input required value={slug} onChange={(e) => setSlug(e.target.value)} className={inp} /></div>
          <div><label className="text-white/70">Name *</label><input required value={name} onChange={(e) => setName(e.target.value)} className={inp} /></div>
          <div><label className="text-white/70">Tagline</label><input value={tagline} onChange={(e) => setTagline(e.target.value)} className={inp} /></div>
          <div><label className="text-white/70">Audience</label><input value={audience} onChange={(e) => setAudience(e.target.value)} className={inp} /></div>
          <div><label className="text-white/70">Items (comma-separated)</label><textarea value={itemsStr} onChange={(e) => setItemsStr(e.target.value)} rows={3} className={inp} /></div>
          <div className="grid grid-cols-2 gap-2">
            <div><label className="text-white/70">Original Price</label><input value={originalPrice} onChange={(e) => setOriginalPrice(e.target.value)} className={inp} /></div>
            <div><label className="text-white/70">Combo Price</label><input value={comboPrice} onChange={(e) => setComboPrice(e.target.value)} className={inp} /></div>
          </div>
          <div><label className="text-white/70">Savings text</label><input value={savings} onChange={(e) => setSavings(e.target.value)} className={inp} /></div>
          <div className="grid grid-cols-2 gap-2">
            <div><label className="text-white/70">Accent</label>
              <select value={accent} onChange={(e) => setAccent(e.target.value)} className={inp}>
                {["purple", "amber", "emerald", "sky"].map(a => <option key={a} value={a} className="bg-[#0a1628]">{a}</option>)}
              </select>
            </div>
            <div><label className="text-white/70">Badge (optional)</label><input value={badge} onChange={(e) => setBadge(e.target.value)} className={inp} /></div>
          </div>
          <label className="flex items-center gap-2"><input type="checkbox" checked={isActive} onChange={(e) => setIsActive(e.target.checked)} />Active</label>
          <div className="flex gap-2 pt-2">
            <button type="submit" disabled={saving} className="flex-1 py-2 rounded bg-purple-600 hover:bg-purple-500 font-semibold disabled:opacity-50">{saving ? "Saving..." : "Save"}</button>
            <button type="button" onClick={onClose} className="px-4 py-2 rounded bg-white/10 hover:bg-white/20">Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
}
