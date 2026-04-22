const USERS_KEY = 'cryptodash_users'

function getUsers() {
  try { return JSON.parse(localStorage.getItem(USERS_KEY)) ?? {} }
  catch { return {} }
}

function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users))
}

export function register({ name, email, password }) {
  const users = getUsers()
  if (users[email]) return { error: 'email_taken' }
  users[email] = { name, email, password }
  saveUsers(users)
  return { user: { name, email } }
}

export function login({ email, password }) {
  const users = getUsers()
  const found = users[email]
  if (!found)                  return { error: 'not_found' }
  if (found.password !== password) return { error: 'wrong_password' }
  return { user: { name: found.name, email } }
}