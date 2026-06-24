import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import AdminProducts from "@/components/admin/AdminProducts";
import AdminCombos from "@/components/admin/AdminCombos";
import AdminContent from "@/components/admin/AdminContent";

export const Route = createFileRoute("/_authenticated/admin")({
  head: () => ({ meta: [{ title: "Admin — Webhut Online" }] }),
  component: AdminPage,
});

type Tab = "subscription" | "non-sub" | "combos" | "content";

function AdminPage() {
  const navigate = useNavigate();
  const [isAdmin, setIsAdmin] = useState<boolean | null>(null);
  const [tab, setTab] = useState<Tab>("subscription");

  useEffect(() => {
    (async () => {
      const { data: userData } = await supabase.auth.getUser();
      if (!userData.user) {
        navigate({ to: "/auth" });
        return;
      }
      const { data, error } = await supabase
        .from("user_roles")
        .select("role")
        .eq("user_id", userData.user.id)
        .eq("role", "admin")
        .maybeSingle();
      if (error) {
        toast.error(error.message);
        setIsAdmin(false);
        return;
      }
      setIsAdmin(!!data);
    })();
  }, [navigate]);

  async function handleSignOut() {
    await supabase.auth.signOut();
    navigate({ to: "/auth" });
  }

  if (isAdmin === null) {
    return <div className="min-h-screen bg-[#0a1628] flex items-center justify-center text-white">Loading...</div>;
  }
  if (!isAdmin) {
    return (
      <div className="min-h-screen bg-[#0a1628] flex flex-col items-center justify-center text-white gap-4 p-6 text-center">
        <h1 className="text-2xl font-bold">Access Denied</h1>
        <p className="text-white/60">Admin only। আপনার অ্যাকাউন্টে admin role নেই।</p>
        <button onClick={handleSignOut} className="px-4 py-2 rounded bg-white/10 hover:bg-white/20">Sign out</button>
        <Link to="/" className="text-purple-300 hover:underline">← Back to site</Link>
      </div>
    );
  }

  const tabs: { id: Tab; label: string }[] = [
    { id: "subscription", label: "Subscription Products" },
    { id: "non-sub", label: "Non-Sub Products" },
    { id: "combos", label: "Combos" },
    { id: "content", label: "Site Content" },
  ];

  return (
    <div className="min-h-screen bg-[#0a1628] text-white">
      <header className="border-b border-white/10 bg-[#0a1628]/95 sticky top-0 z-10 backdrop-blur">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link to="/" className="text-white/70 hover:text-white text-sm">← Site</Link>
            <h1 className="font-bold text-lg">Admin Panel</h1>
          </div>
          <button onClick={handleSignOut} className="text-sm px-3 py-1.5 rounded bg-white/10 hover:bg-white/20">Sign out</button>
        </div>
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 flex gap-1 overflow-x-auto">
          {tabs.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`px-4 py-3 text-sm font-medium whitespace-nowrap border-b-2 transition ${
                tab === t.id ? "border-purple-400 text-white" : "border-transparent text-white/60 hover:text-white"
              }`}
            >
              {t.label}
            </button>
          ))}
        </nav>
      </header>
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {tab === "subscription" && <AdminProducts table="subscription_products" hasValidity={false} />}
        {tab === "non-sub" && <AdminProducts table="non_sub_products" hasValidity={true} />}
        {tab === "combos" && <AdminCombos />}
        {tab === "content" && <AdminContent />}
      </main>
    </div>
  );
}
