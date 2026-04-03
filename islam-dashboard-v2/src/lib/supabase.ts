// src/lib/supabase.ts
import { createClient } from '@supabase/supabase-js';

// Remplace ces valeurs par celles de ton projet Supabase (Settings > API)
const supabaseUrl = 'https://ton-id-projet.supabase.co';
const supabaseKey = 'ta-cle-anon-public';

export const supabase = createClient(supabaseUrl, supabaseKey);