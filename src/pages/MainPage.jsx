import { useAuth } from '../Context/AuthContext.jsx'
import { useNavigate } from 'react-router-dom'

import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { fetchPosts } from '../services/api.js'

export default function MainPage() {
      const { logout } = useAuth()
  const navigate = useNavigate()

  function handleLogout() {
    logout()
    navigate('/login')
  }

  const [query, setQuery] = useState('')
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
  const controller = new AbortController()
  setLoading(true)
  setError('') 
  fetchPosts(controller.signal)
    .then(setPosts)
    .catch((err) => {
      
      if (
        err?.name === 'AbortError' ||
        (typeof err?.message === 'string' &&
         err.message.toLowerCase().includes('abort'))
      ) {
        return
      }
      
      setError(err?.message || 'Failed to load posts')
    })
    .finally(() => setLoading(false))

  
  return () => controller.abort()
}, [])


  const filtered = useMemo(() => {
    const q = query.toLowerCase()
    return posts.filter(p =>
      p.title.toLowerCase().includes(q) || p.body.toLowerCase().includes(q)
    )
  }, [posts, query])

  return (
  <div className="container">
    <header className="header">
      <h1>Posts</h1>
      <div className="actions">
        <input
          className="search"
          placeholder="Search…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button className="logout-btn" onClick={handleLogout}>Logout</button>
      </div>
    </header>

    {loading && <p>Loading…</p>}
    {error && <p className="error">{error}</p>}

    {!loading && !error && (
      <ul className="post-list">
        {filtered.map(p => (
          <li className="post-card" key={p.id}>
            <Link to={`/item/${p.id}`}>
              <h3>{p.title}</h3>
              <p>{p.body.slice(0, 120)}…</p>
            </Link>
          </li>
        ))}
      </ul>
    )}
  </div>
)
}