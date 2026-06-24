import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

type Item = { key: string; value: string };

const LABELS: Record<string, string> = {
  hero_title: "Hero Title",
  hero_subtitle: "Hero Subtitle",
  package_basic_price: "Basic Package Price",
  package_basic_subtitle: "Basic Package Subtitle",
  package_standard_price: "Standard Package Price",
  package_standard_subtitle: "Standard Package Subtitle",
};

export default function AdminContent() {
  const [rows, setRows] = useState<Item[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState<string | null>(null);

  async function load() {
    setLoading(true);
    const { data, error } = await supabase.from("site_content").select("*").order("key");
    if (error) toast.error(error.message);
    else setRows((data ?? []) as Item[]);
    setLoading(false);
  }
  useEffect(() => { load(); }, []);

  async function handleSave(key: string, value: string) {
    setSaving(key);
    const { error } = await supabase.from("site_content").upsert({ key, value }, { onConflict: "key" });
    setSaving(null);
    if (error) toast.error(error.message);
    else toast.success("Saved");
  }

  function update(key: string, value: string) {
    setRows((prev) => prev.map((r) => (r.key === key ? { ...r, value } : r)));
  }

  if (loading) return <div className="text-white/60">Loading...</div>;
  return (
    <div className="space-y-4 max-w-2xl">
      {rows.map((r) => (
        <div key={r.key} className="border border-white/10 rounded-lg p-4 bg-white/5">
          <label className="block text-sm text-white/70 mb-2">{LABELS[r.key] ?? r.key}</label>
          <textarea value={r.value} onChange={(e) => update(r.key, e.target.value)} rows={2}
            className="w-full px-3 py-2 rounded bg-white/10 border border-white/15 outline-none text-sm" />
          <button onClick={() => handleSave(r.key, r.value)} disabled={saving === r.key}
            className="mt-2 px-4 py-1.5 rounded bg-purple-600 hover:bg-purple-500 text-sm font-semibold disabled:opacity-50">
            {saving === r.key ? "Saving..." : "Save"}
          </button>
        </div>
      ))}
    </div>
  );
}
