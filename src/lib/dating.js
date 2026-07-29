import { supabase } from "./supabase";

// Haal profielen op die de gebruiker nog niet geswiped heeft, zichzelf niet meegerekend.
export async function fetchDeck(userId) {
  const { data: swiped } = await supabase.from("swipes").select("swiped_id").eq("swiper_id", userId);
  const excludeIds = [userId, ...(swiped || []).map((s) => s.swiped_id)];

  const { data, error } = await supabase
    .from("profiles")
    .select("*")
    .not("id", "in", `(${excludeIds.join(",")})`)
    .limit(20);

  if (error) {
    console.error("Kon profielen niet laden:", error.message);
    return [];
  }
  return data || [];
}

// Registreer een like of pass. Geeft { matched, matchId } terug als het een match is.
export async function recordSwipe(swiperId, swipedId, direction) {
  const { error } = await supabase.from("swipes").insert({ swiper_id: swiperId, swiped_id: swipedId, direction });
  if (error) {
    console.error("Kon swipe niet opslaan:", error.message);
    return { matched: false };
  }
  if (direction !== "like") return { matched: false };

  // Check of de andere persoon ons al geliked had -> database trigger maakt dan al een match aan.
  const [a, b] = [swiperId, swipedId].sort();
  const { data: match } = await supabase
    .from("matches")
    .select("id")
    .eq("user_a", a)
    .eq("user_b", b)
    .maybeSingle();

  return match ? { matched: true, matchId: match.id } : { matched: false };
}

export async function fetchMatches(userId) {
  const { data, error } = await supabase
    .from("matches")
    .select("id, user_a, user_b, profile_a:profiles!matches_user_a_fkey(*), profile_b:profiles!matches_user_b_fkey(*), messages(content, created_at, sender_id)")
    .or(`user_a.eq.${userId},user_b.eq.${userId}`)
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Kon matches niet laden:", error.message);
    return [];
  }

  return (data || []).map((m) => {
    const other = m.user_a === userId ? m.profile_b : m.profile_a;
    const sortedMsgs = [...(m.messages || [])].sort((x, y) => new Date(x.created_at) - new Date(y.created_at));
    return {
      matchId: m.id,
      ...other,
      lastMessage: sortedMsgs.at(-1)?.content || null,
    };
  });
}

export async function fetchMessages(matchId) {
  const { data, error } = await supabase
    .from("messages")
    .select("*")
    .eq("match_id", matchId)
    .order("created_at", { ascending: true });
  if (error) {
    console.error("Kon berichten niet laden:", error.message);
    return [];
  }
  return data || [];
}

export async function sendMessage(matchId, senderId, content) {
  const { error } = await supabase.from("messages").insert({ match_id: matchId, sender_id: senderId, content });
  if (error) console.error("Bericht versturen mislukt:", error.message);
}

export function subscribeToMessages(matchId, onInsert) {
  const channel = supabase
    .channel(`messages-match-${matchId}`)
    .on("postgres_changes", { event: "INSERT", schema: "public", table: "messages", filter: `match_id=eq.${matchId}` }, (payload) => {
      onInsert(payload.new);
    })
    .subscribe();
  return () => supabase.removeChannel(channel);
}

export async function blockUser(blockerId, blockedId) {
  const { error } = await supabase.from("blocks").insert({ blocker_id: blockerId, blocked_id: blockedId });
  if (error) console.error("Blokkeren mislukt:", error.message);
}

export async function reportUser(reporterId, reportedId, reason = "Niet gespecificeerd") {
  const { error } = await supabase.from("reports").insert({ reporter_id: reporterId, reported_id: reportedId, reason });
  if (error) console.error("Rapporteren mislukt:", error.message);
}
