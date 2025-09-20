import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../Context/AuthContext.jsx'

const VALID = '+254712345678'

export default function LoginPage() {
  const [phone, setPhone] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()
  const { login } = useAuth()

  const onSubmit = (e) => {
    e.preventDefault()
    const re = /^\+254\d{9}$/
    if (!phone) return setError('Phone is required')
    if (!re.test(phone)) return setError('Use format +254XXXXXXXXX')
    if (phone !== VALID) return setError('Invalid credentials')
    setError('')
    login()
    navigate('/', { replace: true })
  }

  return (
    <div className="container">
      <div className="auth-wrap">
        <form className="auth-card" onSubmit={onSubmit} noValidate>
          <h1>Login</h1>

       
          <label htmlFor="phone" className="auth-label">Phone number</label>

          
          <div className="form-row">
            <input
              id="phone"
              className="auth-input"
              placeholder="Enter Phone Number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
            <button type="submit" className="auth-btn">Login</button>
          </div>

          {error && <p className="error">{error}</p>}
        </form>
      </div>
    </div>
  )
}
