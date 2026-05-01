import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

// Create a single supabase client for interacting with your database
export const supabase = createClient(
  supabaseUrl || 'https://placeholder.supabase.co',
  supabaseAnonKey || 'placeholder-key'
);

export const saveToWishlist = async (productId: number) => {
  if (!supabaseUrl) {
    console.log('Supabase credentials missing. Mock saving to wishlist:', productId);
    return;
  }
  
  const { data, error } = await supabase
    .from('wishlist')
    .insert([{ product_id: productId }]);

  if (error) {
    console.error('Error saving to wishlist:', error);
  } else {
    console.log('Saved to wishlist:', data);
  }
};
