import { Routes, Route, Navigate } from 'react-router-dom'
import LoginPage from './pages/LoginPage.jsx'
import MainPage from './pages/MainPage.jsx'
import DetailPage from './pages/DetailPage.jsx'
import { useAuth } from './Context/AuthContext.jsx' 

function PrivateRoute({ children }) {
  const { isAuthenticated } = useAuth()
  return isAuthenticated ? children : <Navigate to="/login" replace />
}

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/" element={<PrivateRoute><MainPage /></PrivateRoute>} />
      <Route path="/item/:id" element={<PrivateRoute><DetailPage /></PrivateRoute>} />
 
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
