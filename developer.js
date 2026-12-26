import { supabase } from "./supabase-client.js";

export async function developerLogin(email, password) {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password
  });

  if (error) {
    throw error;
  }

  const { data: admin, error: adminError } = await supabase
    .from("developer_admins")
    .select("user_id")
    .eq("user_id", data.user.id)
    .maybeSingle();

  if (adminError || !admin) {
    await supabase.auth.signOut();
    throw new Error("Akun ini bukan Developer EXOTICGTPS.");
  }

  return data.user;
}

export async function developerLogout() {
  const { error } = await supabase.auth.signOut();
  if (error) throw error;
}

export async function getPackages() {
  const { data, error } = await supabase
    .from("packages")
    .select("*")
    .order("id");

  if (error) throw error;
  return data;
}

export async function getPromos() {
  const { data, error } = await supabase
    .from("promos")
    .select("*")
    .order("id");

  if (error) throw error;
  return data;
}


export async function getOrders() {
  const { data, error } = await supabase.from("orders").select("*").order("created_at", { ascending: false }).limit(100);
  if (error) throw error;
  return data || [];
}

export async function updateOrderStatus(id, status) {
  const { error } = await supabase.from("orders").update({ status, updated_at: new Date().toISOString() }).eq("id", id);
  if (error) throw error;
}

export async function getReviews() {
  const { data, error } = await supabase.from("reviews").select("*").order("created_at", { ascending: false }).limit(100);
  if (error) throw error;
  return data || [];
}

export async function approveReview(id, approved) {
  const { error } = await supabase.from("reviews").update({ is_approved: approved }).eq("id", id);
  if (error) throw error;
}
