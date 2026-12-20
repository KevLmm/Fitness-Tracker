import { Link } from 'react-router-dom';
import { useState } from 'react';
import { supabase } from '../lib/supabaseClient';
import { useNavigate } from 'react-router-dom';


function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    async function handleSubmit(e) {
        e.preventDefault()
        setError('')
        setLoading(true)

     try {
        const { data, error } = await supabase.auth.signInWithPassword({
            email,
            password
        })

        if (error) {
            setError(error.message)
            setLoading(false)
            return
        }

        navigate('/dashboard')
     } finally {
        setLoading(false)
     }
    }

    const [loading, setLoading] = useState(false)
    
    return (
        <div className="page">
            <h1>Login</h1>
            <form onSubmit={handleSubmit}>
                <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                />
                <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                />
                {error && <p className="error-message">{error}</p>}
                <button type="submit" className="btn btn-filled" disabled={loading}>
                    {loading ? 'Logging in...' : 'Login'}
                </button>
        
            </form>
            <Link to="/signup">Don't have an account? Sign up</Link>
            <Link to="/">Back to home</Link>
        </div>
    )
}
export default Login