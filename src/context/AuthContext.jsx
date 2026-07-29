import React, { createContext, useContext, useEffect, useState } from "react";
import { supabase } from "../lib/supabase";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [session, setSession] = useState(undefined); // undefined = nog aan het laden
  const [profile, setProfile] = useState(null);
  const [profileLoading, setProfileLoading] = useState(false);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => setSession(data.session));

    const { data: listener } = supabase.auth.onAuthStateChange((_event, newSession) => {
      setSession(newSession);
    });

    return () => listener.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (!session?.user) {
      setProfile(null);
      return;
    }
    loadProfile(session.user.id);
  }, [session?.user?.id]);

  async function loadProfile(userId) {
    setProfileLoading(true);
    const { data, error } = await supabase
      .from("profiles")
      .select("*")
      .eq("id", userId)
      .maybeSingle();
    if (error) console.error("Kon profiel niet laden:", error.message);
    setProfile(data || null);
    setProfileLoading(false);
  }

  async function signInWithGoogle() {
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: window.location.origin,
      },
    });
    if (error) console.error("Google-login mislukt:", error.message);
  }

  async function signOut() {
    await supabase.auth.signOut();
  }

  async function saveProfile(fields) {
    if (!session?.user) return { error: "Niet ingelogd" };
    const payload = { id: session.user.id, ...fields };
    const { data, error } = await supabase
      .from("profiles")
      .upsert(payload)
      .select()
      .single();
    if (!error) setProfile(data);
    return { data, error };
  }

  const value = {
    session,
    user: session?.user || null,
    profile,
    profileLoading,
    signInWithGoogle,
    signOut,
    saveProfile,
    refreshProfile: () => session?.user && loadProfile(session.user.id),
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth moet binnen AuthProvider gebruikt worden");
  return ctx;
}
