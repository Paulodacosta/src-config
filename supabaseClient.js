import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://mwhhrfozbfqqomxgvbgr.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im13aGhyZm96YmZxcW9teGd2YmdyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDc4NjI4OTQsImV4cCI6MjA2MzQzODg5NH0.1EqM-MoaBgxBd6pugY8iiy5H2xkfyBlX14G4rySsers';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);