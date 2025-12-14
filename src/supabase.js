
import { createClient } from '@supabase/supabase-js'
const supabaseUrl = 'https://ztglqrptbmuyofxckbhx.supabase.co'
const supabaseKey ="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inp0Z2xxcnB0Ym11eW9meGNrYmh4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTM4MjQyODEsImV4cCI6MjA2OTQwMDI4MX0.dmQqbTbDrAK7-fEXLsFYkHKy76fzapdeu6PkuyIK_Bw"
const supabase = createClient(supabaseUrl, supabaseKey);

export default supabase;