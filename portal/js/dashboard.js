async function init() {
  const session = await requireAuth()
  if (!session) return

  loadDogs(session)
}

async function logout() {
  const client = window.supabaseClient

  if (!client) {
    console.error("Supabase client not initialized")
    return
  }

  const { error } = await client.auth.signOut()

  if (error) {
    console.error("Sign out error:", error)
    return
  }

  window.location.href = "/login.html"
}
init()