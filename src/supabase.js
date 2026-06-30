import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://rzhmjxfzysvjnbuxfayo.supabase.co"

const supabaseAnonKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJ6aG1qeGZ6eXN2am5idXhmYXlvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODI2Mzc5ODcsImV4cCI6MjA5ODIxMzk4N30.y9cUZ74yZGTkadNCnpWdDvaYPFFNEnsrFY6H7lP0SlM"

export const supabase = createClient(supabaseUrl, supabaseAnonKey);