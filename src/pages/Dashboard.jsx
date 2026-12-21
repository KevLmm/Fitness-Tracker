import { useEffect, useState} from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabaseClient'
import { useAuth } from '../context/AuthContext'
import { Link } from 'react-router-dom'
import { plans } from '../data/plans'
import PlanDisplay from '../components/PlanDisplay'


function Dashboard() {
    const { session }  = useAuth()
    const navigate = useNavigate()
    const [profile, setProfile] = useState(null)
    const plan = profile ? plans[profile.fitness_goal] : null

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

    if (!plan) {
        return (
            <div className = "page"> 
            
             <p>Don't see a workout?</p>
            <Link to="/plan" className="btn btn-filled">Generate a new plan</Link>
            </div>
        )
    }

    return (
        
        <div className ="page">
            
            <h1>Welcome{profile ? `, ${profile.first_name}` : ''}!</h1>
            <h2>Your goal{profile ? `: ${profile.fitness_goal}` : ''}</h2>
            {profile?.current_plan ? (
                <PlanDisplay plan={profile.current_plan} />
            ) : (
                <p>You don't have a plan yet.</p>
            )}
            <Link to="/plan" className="btn btn-filled">Generate a new plan</Link>
            <Link to="/goal" className="btn btn-outline">Change goal</Link>
            <button className="btn btn-outline" onClick={handleLogout}>Log out</button>
            
        
        </div>
         
    )
}

export default Dashboard