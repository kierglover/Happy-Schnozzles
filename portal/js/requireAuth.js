async function requireAuth() {
  const client = window.supabaseClient

  if (!client) {
    console.error("Supabase client not initialized")
    return null
  }

  const { data: { session }, error } = await client.auth.getSession()

  if (error) {
    console.error("Auth session error:", error)
    return null
  }

  if (!session) {
    window.location.href = "/login.html"
    return null
  }

  return session
}