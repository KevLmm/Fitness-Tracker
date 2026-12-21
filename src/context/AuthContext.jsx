import { createContext, useContext, useEffect, useState } from 'react'
import { supabase } from '../lib/supabaseClient'


const AuthContext = createContext(null)

export function AuthProvider ({ children }) {
    const [session, setSession] = useState(null)
    const [loading, setLoading] = useState(true)
    const [profile, setProfile] = useState(null)

    useEffect(() => {
        supabase.auth.getSession().then(({ data}) => {
            setSession(data.session)
            setLoading(false)

        })
     

        const { data: listener } = supabase.auth.onAuthStateChange((_event, newSession) => {
            setSession(newSession)
        })
        return () => listener.subscription.unsubscribe()
    }, [])

    useEffect(() => {
        if (!session) {
            setProfile(null)
            return
        }

        async function loadProfile() {
            const { data, error } = await supabase
                .from('profiles')
                .select('*')
                .eq('id', session.user.id)
                .single()
            
            if (error) console.error('profile error:', error)
                setProfile(data)
        }
        loadProfile()
    }, [session])

    return (
        <AuthContext.Provider value ={{ session, loading, profile, setProfile }}>
            {children}
        </AuthContext.Provider>
    
    )

}

export function useAuth() {
    return useContext(AuthContext)
}