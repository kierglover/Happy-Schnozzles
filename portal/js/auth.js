document.addEventListener("DOMContentLoaded", () => {

  const client = window.supabaseClient

  if (!client) {
    console.error("Supabase client not initialized")
    return
  }

  console.log("auth.js loaded")

  // SIGNUP
  const signupForm = document.getElementById("signup-form")

  if (signupForm) {
    signupForm.addEventListener("submit", async (e) => {
      e.preventDefault()

      const email = document.getElementById("email").value
      const password = document.getElementById("password").value

      const { data, error } = await client.auth.signUp({
        email,
        password
      })

      console.log({ data, error })

      if (error) {
        alert(error.message)
        return
      }

      alert("Signup successful")
    })
  }

  // LOGIN
  const loginForm = document.getElementById("login-form")

  if (loginForm) {
    loginForm.addEventListener("submit", async (e) => {
      e.preventDefault()

      const email = document.getElementById("email").value
      const password = document.getElementById("password").value

      const { data, error } = await client.auth.signInWithPassword({
        email,
        password
      })

      console.log({ data, error })

      if (error) {
        alert(error.message)
        return
      }

      window.location.href = "/dashboard.html"
    })
  }

})