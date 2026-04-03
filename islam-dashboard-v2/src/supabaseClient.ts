import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://diitebmiretqsnovhqfo.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRpaXRlYm1pcmV0cXNub3ZocWZvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Njg5OTczNTksImV4cCI6MjA4NDU3MzM1OX0.OagDE_ChiwSjfHbt-5D60gAJxjj-ns1PxHBf0VWiUug'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)