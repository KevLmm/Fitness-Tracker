import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext'
import { plans } from '../data/plans'
import PlanDisplay from '../components/PlanDisplay'
import { supabase } from '../lib/supabaseClient';
import { useState } from 'react'



function PlanGenerator() {

    
    const [saving, setSaving] = useState(false)
    const { session, profile, setProfile } = useAuth()
    const [ error, setError ] = useState('')
    const navigate = useNavigate()

    async function handleSave() {
        setSaving(true)
        setError('')

        const { data, error } = await supabase
            .from('profiles')
            .update({ current_plan: plan})
            .eq('id', session.user.id)
            .select()
            .single()

        setSaving(false)

        if (error) {
            setError(error.message)
            ReadableStreamDefaultController
            setProfile(data)
            navigate('/dashboard')
        }
    }
    console.log('profile in Plangenerator:', profile)
    if (!profile) return <div className="page"><p>Loading...</p></div>
    
    const plan = plans[profile.fitness_goal]
    console.log('goal:', JSON.stringify(profile.fitness_goal), Object.keys(plans))
    if (!plan) {
        return (
            <div className="page">
                <p>We couldn't find a plan for your goal.</p>
                <Link to="/goal" className="btn btn-filled">Choose a goal</Link>
                <Link to="/dashboard">Back to dashboard</Link>
            </div>
        )
    }

    return (
        <div className="page plan-page">
            <PlanDisplay plan={plan} />

            {error && <p className="error-message">{error}</p>}
            <button className="btn btn-filled" onClick={handleSave} disabled={saving}>
                {saving ? 'Saving...' : 'Use this plan'}
            </button>

            <p className="disclaimer">
                General fitness information, not medical advice
            </p>
            <Link to="/dashboard">Back to dashboard</Link>
        </div>
    )

}

export default PlanGenerator