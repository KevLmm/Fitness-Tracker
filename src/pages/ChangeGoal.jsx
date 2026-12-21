import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext'
import { supabase } from '../lib/supabaseClient';
import { useState } from 'react'
import { plans } from '../data/plans'

function ChangeGoal()  {
    const { session, profile, setProfile } = useAuth()
    const navigate = useNavigate()
    const [selected, setSelected] = useState(false)
    const [error, setError] = useState('')
    const [saving, setSaving] = useState(false)

    if (!profile) return <div className="page"><p>Loading... </p></div>

    const saved = plans[profile.fitness_goal] ? profile.fitness_goal : ''
    const goal = selected ?? profile.fitness_goal
    const plan = plans[goal]

    async function handleSubmit(e) {
        e.preventDefault()
        setError('')
        setSaving(true)

       const { data, error } = await supabase
            .from('profiles')
            .update({ fitness_goal: goal, current_plan: plan})
            .eq('id', session.user.id)
            .select()
            .single()

        setSaving(false)

        if (error) {
            setError(error.message)
            return
        }

        setProfile(data)
        navigate('/dashboard')
    }

    return (
        <div className="page">
            <h1>Want to change your goal?</h1>
            <p>Current goal: {plans[profile.fitnesss_goal]?.title ?? profile.fitness_goal}</p>

            <form onSubmit={handleSubmit}>
                <select value={goal} onChange={(e) => setSelected(e.target.value)} required>
                    <option value="">Select a goal</option>
                    {Object.entries(plans).map(([key, plan]) => (
                        <option key={key} value={key}>{plan.title}</option>
                    ))}
                </select>
                
                {error && <p className="error-message">{error}</p>}

                <button type="submit" className="btn btn-filled" disabled={saving}>
                    {saving ? 'Saving...' : 'Save Goal'}
                </button>
            </form>

            <Link to="/dashboard">Cancel</Link>

        </div>
    )


}

export default ChangeGoal