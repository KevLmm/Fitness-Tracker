import { useEffect, useState} from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabaseClient'
import { useAuth } from '../context/AuthContext'
import { Link } from 'react-router-dom'

function Dashboard() {
    const { session }  = useAuth()
    const navigate = useNavigate()
    const [profile, setProfile] = useState(null)

    useEffect(() => {
        async function loadProfile() {
            const { data, error } = await supabase
                .from('profiles') 
                .select('*')
                .eq('id', session.user.id)
                .single()
            
            console.log('profile:', data, error)
            setProfile(data)
        }
        loadProfile()
    }, [session])

    async function handleLogout() {
        await supabase.auth.signOut()
        navigate('/')
    }

    return (
        <div className ="page">
            <h1>Welcome{profile ? `, ${profile.first_name}` : ''}!</h1>
            <h2>Your goal{profile ? `: ${profile.fitness_goal}` : ''}</h2>
            <p>Your workouts will show up here.</p>
            <p>Don't see a workout?</p>
            <button className="btn btn-outline" onClick={handleLogout}>Log out</button>
            <Link to="/plan" className="btn btn-filled">Generate a new plan</Link>
        
        </div>
         
    )
}

export default Dashboard