import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";

const hasValidConfig = supabaseUrl && supabaseAnonKey;

if (!hasValidConfig && process.env.NODE_ENV === "development") {
  console.warn("[Supabase] Variables de entorno no configuradas. Configurá .env.local");
}

export const supabase = hasValidConfig
  ? createClient(supabaseUrl, supabaseAnonKey)
  : (new Proxy({} as any, {
      get(_target, prop: string) {
        if (prop === "from") {
          return () => {
            throw new Error(
              "Supabase no está configurado. Configurá NEXT_PUBLIC_SUPABASE_URL y NEXT_PUBLIC_SUPABASE_ANON_KEY en las variables de entorno de Vercel."
            );
          };
        }
        return () => {
          throw new Error("Supabase no está configurado.");
        };
      },
    }) as ReturnType<typeof createClient>);
