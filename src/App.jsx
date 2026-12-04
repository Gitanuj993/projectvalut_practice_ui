import { useEffect, useState } from 'react'
import { supabase } from './lib/supabaseClient'

import './App.css'

function App() {
    const [technologies,setTechnologies] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

     async function fetchTechnologies() {
        setLoading(true)
        setError(null)

        const { data, error } = await supabase.from('tech_stack').select('*')

        if (error) {
            setError(error.message) ;
        }
        else {
            setTechnologies(data || []) ;
        }
        setLoading(false) ;
     }

;
    useEffect(() => {fetchTechnologies(); }, []);
     if (loading) return <p>Loading...</p>
     if (error) return <p>Error : {error}</p>

     return (
        <div>
            <h1>My Technology Stack</h1>
            {technologies.map( (tech) =>(
                <div key={tech.id}>
                    {/* <h3>{tech.name}</h3> */}
                    <p> {tech.name} : {tech.category} </p> <br></br>
                </div>
            ) )}
            <span>Made with Love From AT</span>
        </div>
        
     ) 
}

export default App
