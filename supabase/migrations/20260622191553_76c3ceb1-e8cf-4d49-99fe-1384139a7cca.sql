
-- ============ ROLES ============
CREATE TYPE public.app_role AS ENUM ('admin', 'user');

CREATE TABLE public.user_roles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  role public.app_role NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (user_id, role)
);

GRANT SELECT ON public.user_roles TO authenticated;
GRANT ALL ON public.user_roles TO service_role;
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;

CREATE OR REPLACE FUNCTION public.has_role(_user_id uuid, _role public.app_role)
RETURNS boolean
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public
AS $$
  SELECT EXISTS (SELECT 1 FROM public.user_roles WHERE user_id = _user_id AND role = _role)
$$;

CREATE POLICY "Users view own roles" ON public.user_roles FOR SELECT TO authenticated USING (auth.uid() = user_id);
CREATE POLICY "Admins view all roles" ON public.user_roles FOR SELECT TO authenticated USING (public.has_role(auth.uid(), 'admin'));

-- Trigger: auto-grant admin role to specific email on signup
CREATE OR REPLACE FUNCTION public.handle_new_user_role()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public
AS $$
BEGIN
  IF NEW.email = 'webhutonline01@gmail.com' THEN
    INSERT INTO public.user_roles (user_id, role) VALUES (NEW.id, 'admin') ON CONFLICT DO NOTHING;
  ELSE
    INSERT INTO public.user_roles (user_id, role) VALUES (NEW.id, 'user') ON CONFLICT DO NOTHING;
  END IF;
  RETURN NEW;
END;
$$;

CREATE TRIGGER on_auth_user_created
AFTER INSERT ON auth.users
FOR EACH ROW EXECUTE FUNCTION public.handle_new_user_role();

-- Backfill: if the admin email already exists, promote them now
INSERT INTO public.user_roles (user_id, role)
SELECT id, 'admin'::public.app_role FROM auth.users WHERE email = 'webhutonline01@gmail.com'
ON CONFLICT DO NOTHING;

-- ============ TIMESTAMP HELPER ============
CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN NEW.updated_at = now(); RETURN NEW; END; $$;

-- ============ SUBSCRIPTION PRODUCTS ============
CREATE TABLE public.subscription_products (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  category text NOT NULL,
  price text,
  photo_url text,
  sort_order integer NOT NULL DEFAULT 0,
  is_active boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.subscription_products TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.subscription_products TO authenticated;
GRANT ALL ON public.subscription_products TO service_role;
ALTER TABLE public.subscription_products ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public view sub products" ON public.subscription_products FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Admins manage sub products" ON public.subscription_products FOR ALL TO authenticated USING (public.has_role(auth.uid(), 'admin')) WITH CHECK (public.has_role(auth.uid(), 'admin'));
CREATE TRIGGER trg_sub_products_updated BEFORE UPDATE ON public.subscription_products FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- ============ NON-SUBSCRIPTION PRODUCTS ============
CREATE TABLE public.non_sub_products (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  category text NOT NULL,
  validity text NOT NULL DEFAULT 'Unlimited',
  price text,
  photo_url text,
  sort_order integer NOT NULL DEFAULT 0,
  is_active boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.non_sub_products TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.non_sub_products TO authenticated;
GRANT ALL ON public.non_sub_products TO service_role;
ALTER TABLE public.non_sub_products ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public view non-sub products" ON public.non_sub_products FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Admins manage non-sub products" ON public.non_sub_products FOR ALL TO authenticated USING (public.has_role(auth.uid(), 'admin')) WITH CHECK (public.has_role(auth.uid(), 'admin'));
CREATE TRIGGER trg_non_sub_updated BEFORE UPDATE ON public.non_sub_products FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- ============ COMBOS ============
CREATE TABLE public.combos (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text UNIQUE NOT NULL,
  name text NOT NULL,
  tagline text NOT NULL,
  audience text NOT NULL,
  items jsonb NOT NULL DEFAULT '[]'::jsonb,
  original_price text NOT NULL,
  combo_price text NOT NULL,
  savings text NOT NULL,
  accent text NOT NULL DEFAULT 'purple',
  badge text,
  photo_url text,
  sort_order integer NOT NULL DEFAULT 0,
  is_active boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.combos TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.combos TO authenticated;
GRANT ALL ON public.combos TO service_role;
ALTER TABLE public.combos ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public view combos" ON public.combos FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Admins manage combos" ON public.combos FOR ALL TO authenticated USING (public.has_role(auth.uid(), 'admin')) WITH CHECK (public.has_role(auth.uid(), 'admin'));
CREATE TRIGGER trg_combos_updated BEFORE UPDATE ON public.combos FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- ============ SITE CONTENT (key-value for editable copy) ============
CREATE TABLE public.site_content (
  key text PRIMARY KEY,
  value text NOT NULL,
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.site_content TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.site_content TO authenticated;
GRANT ALL ON public.site_content TO service_role;
ALTER TABLE public.site_content ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public view site content" ON public.site_content FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Admins manage site content" ON public.site_content FOR ALL TO authenticated USING (public.has_role(auth.uid(), 'admin')) WITH CHECK (public.has_role(auth.uid(), 'admin'));
CREATE TRIGGER trg_site_content_updated BEFORE UPDATE ON public.site_content FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- Seed site_content with hero/packages defaults
INSERT INTO public.site_content (key, value) VALUES
  ('hero_title', 'Premium Digital Tools at Wholesale Prices'),
  ('hero_subtitle', 'Access 500+ subscription & non-subscription tools — SEO, AI, Streaming, Design & more.'),
  ('package_basic_price', '৳০'),
  ('package_basic_subtitle', 'কোনো মাসিক ফি নেই'),
  ('package_standard_price', '৳৪৯৯'),
  ('package_standard_subtitle', 'প্রতি মাসে')
ON CONFLICT (key) DO NOTHING;

-- ============ STORAGE: product-photos bucket policies ============
-- (Bucket itself is created via storage tool; policies added here)
CREATE POLICY "Public read product photos" ON storage.objects FOR SELECT TO anon, authenticated USING (bucket_id = 'product-photos');
CREATE POLICY "Admins upload product photos" ON storage.objects FOR INSERT TO authenticated WITH CHECK (bucket_id = 'product-photos' AND public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins update product photos" ON storage.objects FOR UPDATE TO authenticated USING (bucket_id = 'product-photos' AND public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins delete product photos" ON storage.objects FOR DELETE TO authenticated USING (bucket_id = 'product-photos' AND public.has_role(auth.uid(), 'admin'));
