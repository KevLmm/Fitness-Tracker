import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext'
import { plans } from '../data/plans'



function PlanGenerator() {

    const { profile } = useAuth()
    console.log('profile in Plangenerator:', profile)
    if (!profile) return <div className="page"><p>Loading...</p></div>
    
    const plan = plans[profile.fitness_goal]
    console.log('goal:', JSON.stringify(profile.fitness_goal), Object.keys(plans))
    if (!plan) {
        return (
            <div className="page">
                <p>We couldn't find a plan for your goal.</p>
                <Link to="/dashboard">Back to dashboard</Link>
            </div>
        )
    }

    return (
        <div className="page plan-page">
            <h1>{plan.title}</h1>
            <p>{plan.description}</p>

            <div className="plan-list">
                {plan.days.map((d) => (
                    <div key = {d.day} className="plan-day">
                        <h3>{d.day}: {d.focus}</h3>
                        <p>{d.details}</p>
                    </div>
                ))}
            </div>

            <p className="disclaimer">
                General fitness information, not medical advice
            </p>
            <Link to="/dashboard">Back to dashboard</Link>
        </div>
    )

}

export default PlanGenerator