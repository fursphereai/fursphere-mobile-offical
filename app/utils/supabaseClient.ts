import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = 'https://mhvvbxrdztgnaxtusobx.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im1odnZieHJkenRnbmF4dHVzb2J4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDQwNTc1NDQsImV4cCI6MjA1OTYzMzU0NH0.-zlNuP4JOgP2M3kYZnzxJFgdzrY1TGPHy7MAnRbfN9k';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);