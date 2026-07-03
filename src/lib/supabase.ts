import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";

if (!supabaseUrl || !supabaseAnonKey) {
  console.error("[Supabase] ERROR: faltan variables de entorno. Revisá .env.local");
  console.error("  URL:", supabaseUrl ? "OK" : "FALTANTE");
  console.error("  ANON_KEY:", supabaseAnonKey ? "OK" : "FALTANTE");
} else if (supabaseUrl.includes("/rest/v1")) {
  console.error("[Supabase] ERROR: NEXT_PUBLIC_SUPABASE_URL debe ser la URL base del proyecto, sin /rest/v1.");
  console.error("  Ejemplo correcto: https://tu-proyecto.supabase.co");
} else if (!supabaseAnonKey.startsWith("eyJ")) {
  console.error("[Supabase] ERROR: ANON_KEY no parece válida. Las keys de Supabase empiezan con 'eyJ'.");
  console.error("  Actual:", supabaseAnonKey.slice(0, 20) + "...");
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
