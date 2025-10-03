import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Database types
export interface Comment {
  id: string;
  book_id: string;
  user_name: string;
  user_email: string;
  content: string;
  rating?: number;
  created_at: string;
  updated_at: string;
}

export interface CommentInsert {
  book_id: string;
  user_name: string;
  user_email: string;
  content: string;
  rating?: number;
}

export interface CommentUpdate {
  content?: string;
  rating?: number;
}
