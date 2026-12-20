import { Link, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';


function Home() {

    const { session } = useAuth()
    if (session) return <Navigate to ="/dashboard" replace />

    return (
        <div className="home">
            <header className="navbar">
                <Link to="/login" className="btn btn-outline">Login</Link>
                <Link to="/signup" className="btn btn-filled">Sign Up</Link>
            </header>

            <main className="hero">
                <h1 className="title">FitMe</h1>
                <p className="tagline">Track your workouts. Reach your goals</p>
                </main>
            
        </div>
    
    )
}
export default Home