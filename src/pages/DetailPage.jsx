import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { fetchPost } from '../services/api.js'

export default function DetailPage() {
  const { id } = useParams()
  const [post, setPost] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
  const controller = new AbortController()
  setLoading(true)
  setError('') 

  fetchPost(id, controller.signal)
    .then(setPost)
    .catch((err) => {
      if (
        err?.name === 'AbortError' ||
        (typeof err?.message === 'string' &&
         err.message.toLowerCase().includes('abort'))
      ) {
        return
      }
      setError(err?.message || 'Failed to load post')
    })
    .finally(() => setLoading(false))

  return () => controller.abort()
}, [id])


  if (loading) return <div className="container"><p>Loading…</p></div>
  if (error)   return <div className="container"><p className="error">{error}</p></div>
  if (!post)   return null

  return (
    <div className="container">
      <article className="card">
        <h1>{post.title}</h1>
        <p>{post.body}</p>
        <Link to="/" className="back">← Back</Link>
      </article>
    </div>
  )
}
