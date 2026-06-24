import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { SUBSCRIPTION_PRODUCTS, type SubProduct, COMBOS, type Combo } from "@/lib/subscription-data";
import { NON_SUB_PRODUCTS, type NonSubProduct } from "@/lib/non-sub-data";

export type SubProductWithPhoto = SubProduct & { photo_url?: string | null; in_stock?: boolean };
export type NonSubProductWithPhoto = NonSubProduct & { photo_url?: string | null; in_stock?: boolean };

export function useSubProducts() {
  const [items, setItems] = useState<SubProductWithPhoto[]>(SUBSCRIPTION_PRODUCTS);
  useEffect(() => {
    supabase
      .from("subscription_products")
      .select("name, category, photo_url, in_stock")
      .eq("is_active", true)
      .order("category")
      .order("sort_order")
      .then(({ data, error }) => {
        if (!error && data && data.length > 0) setItems(data as SubProductWithPhoto[]);
      });
  }, []);
  return items;
}

export function useNonSubProducts() {
  const [items, setItems] = useState<NonSubProductWithPhoto[]>(NON_SUB_PRODUCTS);
  useEffect(() => {
    supabase
      .from("non_sub_products")
      .select("name, category, validity, photo_url, in_stock")
      .eq("is_active", true)
      .order("category")
      .order("sort_order")
      .then(({ data, error }) => {
        if (!error && data && data.length > 0) {
          setItems(data.map((d) => ({ name: d.name, category: d.category, validity: d.validity, photo_url: d.photo_url, in_stock: d.in_stock })) as NonSubProductWithPhoto[]);
        }
      });
  }, []);
  return items;
}

export function useCombos() {
  const [items, setItems] = useState<Combo[]>(COMBOS);
  useEffect(() => {
    supabase
      .from("combos")
      .select("*")
      .eq("is_active", true)
      .order("sort_order")
      .then(({ data, error }) => {
        if (!error && data && data.length > 0) {
          setItems(
            data.map((c) => ({
              id: c.slug,
              name: c.name,
              tagline: c.tagline,
              audience: c.audience,
              items: (c.items as string[]) ?? [],
              originalPrice: c.original_price,
              comboPrice: c.combo_price,
              savings: c.savings,
              accent: (c.accent as Combo["accent"]) ?? "purple",
              badge: c.badge ?? undefined,
            })),
          );
        }
      });
  }, []);
  return items;
}

export function useSiteContent() {
  const [map, setMap] = useState<Record<string, string>>({});
  useEffect(() => {
    supabase
      .from("site_content")
      .select("key, value")
      .then(({ data, error }) => {
        if (!error && data) {
          const m: Record<string, string> = {};
          data.forEach((r) => { m[r.key] = r.value; });
          setMap(m);
        }
      });
  }, []);
  return map;
}
