async function loadDogs(session) {
  const client = window.supabaseClient

  if (!client) {
    console.error("Supabase client missing")
    return
  }

  const { data, error } = await client
    .from("dogs")
    .select("*")
    .eq("user_id", session.user.id)

  if (error) {
    console.error("Dogs load error:", error)
    return
  }

  const container = document.getElementById("dogs-list")

  if (!container) return

  container.innerHTML = data.map(dog => `
    <div class="border p-2 mt-2">
      <b>${dog.dog_name}</b> - ${dog.breed || "No breed"}
    </div>
  `).join("")
}


// CREATE DOG
const form = document.getElementById("dog-form")

if (form) {
  form.addEventListener("submit", async (e) => {
    e.preventDefault()

    const client = window.supabaseClient

    const session = await client.auth.getSession()

    const dog_name = document.getElementById("dog-name").value
    const breed = document.getElementById("breed").value

    const { error } = await client.from("dogs").insert({
      user_id: session.data.session.user.id,
      dog_name,
      breed
    })

    if (error) {
      console.error(error)
      alert(error.message)
      return
    }

    location.reload()
  })
}