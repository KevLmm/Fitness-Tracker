import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

function ProtectedRoute({ children }) {
    const { session, loading } = useAuth()

    if (loading) return null
    if (!session) return <Navigate to="/login" />
    return children
}

export default ProtectedRoute