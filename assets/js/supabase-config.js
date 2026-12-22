/**
 * Supabase Client Configuration
 * Project Ref: adxsvgbmmhcbwjpvbpbz
 *
 * Isi SUPABASE_ANON_KEY dengan "anon public" (atau "Publishable") key
 * dari Supabase Dashboard -> Project Settings -> API.
 */
window.SUPABASE_CONFIG = {
  url: "https://adxsvgbmmhcbwjpvbpbz.supabase.co",
  anonKey: "sb_publishable_Kf67E-mL89ytOVDnAP6ISg_OpvVV-tm",
  table: "site_settings",
  rowId: "main",
  bucket: "portfolio-media"
};

window.createPortfolioSupabaseClient = () => {
  const cfg = window.SUPABASE_CONFIG;
  if (!cfg || !cfg.url || !cfg.anonKey || typeof window.supabase === "undefined") {
    return null;
  }
  return window.supabase.createClient(cfg.url, cfg.anonKey);
};
