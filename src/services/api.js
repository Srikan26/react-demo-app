const BASE = 'https://jsonplaceholder.typicode.com'

export async function fetchPosts(signal) {
  const res = await fetch(`${BASE}/posts`, { signal })
  if (!res.ok) throw new Error('Failed to fetch posts')
  return res.json()
}

export async function fetchPost(id, signal) {
  const res = await fetch(`${BASE}/posts/${id}`, { signal })
  if (!res.ok) throw new Error('Failed to fetch post')
  return res.json()
}
