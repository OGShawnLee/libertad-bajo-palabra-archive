import type { SupabaseClient, User } from "@supabase/supabase-js";
import { writable } from "svelte/store";

export const client = writable<SupabaseClient>();
export const user = writable<User | null>(null);
