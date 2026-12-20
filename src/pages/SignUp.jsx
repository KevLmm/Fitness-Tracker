import { Link } from 'react-router-dom';
import { useState } from 'react';
import { supabase } from '../lib/supabaseClient';
import { useNavigate } from 'react-router-dom';


function SignUp() {
    
        
            const [firstName , setFirstName] = useState('');
            const [lastName, setLastName] = useState('');
            const [age, setAge] = useState('');
            const [email, setEmail] = useState('');
            const [password, setPassword] = useState('');
            const [feet, setFeet] = useState('');
            const [inches, setInches] = useState('');
            const [weight, setWeight] = useState('');
            const [fitnessGoal, setFitnessGoal] = useState('');
            const [error, setError] = useState('')
            const navigate = useNavigate()

            async function handleSubmit(e) {
                e.preventDefault()
                setError('')
                setLoading(true)
                const totalInches = Number(feet) * 12 + Number(inches)
                const { error } = await supabase.auth.signUp({
                    email, 
                    password,
                    options: {
                        data: {
                            first_name: firstName,
                            last_name: lastName,
                            age,
                            height: totalInches,
                            weight,
                            fitness_goal: fitnessGoal,
                        },
                    },
                })

                if (error) {
                    setError(error.message)
                    setLoading(false)
                    return
                }

                navigate('/')
            }

           

            const [loading, setLoading] = useState(false)

            return (
            <div className="page">
            <h1>Sign Up</h1>
            <p>Start or continue your fitness journey with us.</p>
                <form onSubmit={handleSubmit}>
                    <input
                        type="text"
                        placeholder="First Name"
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                        required
                    />
                    <input
                        type="text"
                        placeholder="Last Name"
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                        required
                    />
                    <input
                        type="number"
                        placeholder="Age"
                        value={age}
                        onChange={(e) => setAge(e.target.value)}
                        required
                    />
                    <input
                        type="email"
                        placeholder="Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                    <input
                        type="password"
                        placeholder="Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                    <label htmlFor="feet">Height:</label>
                    <div className = "height-row">
                        <select
                            id="feet" value ={feet} 
                            onChange={(e) => setFeet(e.target.value)}
                            required
                        >
                            <option value="">Select Feet</option>
                            {[4, 5, 6, 7].map((n) => (
                                <option key = {n} value={n}>{n} ft</option>
                            ))}
                        
                        </select>
                        <select 
                            id ="inches" value ={inches} 
                            onChange={(e) => setInches(e.target.value)}
                            required
                        >
                            <option value="">Select Inches</option>
                            {Array.from({ length: 12}, (_, i) => (
                            <option key ={i} value ={i}>{i} in</option>
                            ))}
                        
                        </select>
                    </div>
                    <input
                        type="number"
                        placeholder="Weight (lbs)"
                        value={weight}
                        onChange={(e) => setWeight(e.target.value)}
                    />
                    <select
                        id = "fitness-goal" value ={fitnessGoal}
                        onChange = {(e) => setFitnessGoal(e.target.value)}
                        required
                    >
                        <option value="">Select fitness goal</option>
                        <option value="Weight-Loss">Weight Loss</option>
                        <option value="Strength/Muscle Gain">Strength/Muscle Gain</option>
                        <option value="Endurance">Endurance</option>
                        <option value="Cardio">Cardio</option>
                        <option value="Maintain">Maintain</option>
                    </select>
                    {error && <p style={{ color: '#f87171' }}>{error}</p>}
                    <button type="submit" className="btn btn-filled" disabled ={loading}>
                        {loading ? 'Creating account...' : 'Create Account'}
                    </button>
                </form>
            <Link to="/login" className="btn btn-filled">Already have an account?</Link>
            
            
            
            
            
            <Link to="/">Back to home</Link>
        </div>
    )
}

export default SignUp