import { createClient } from '@supabase/supabase-js';

export const SUPABASE_URL = 'https://faybaftlittxlbkrdczd.supabase.co';
export const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZheWJhZnRsaXR0eGxia3JkY3pkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTg2NDgzMTYsImV4cCI6MjA3NDIyNDMxNn0.A49GyTnQXueENIePpAtpRFUGJhHINPG6UTHwRxrgbeQ';

export const supabaseClient = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
  auth: { persistSession: false },
});

export const ADS_BUCKET = 'ads-images';
