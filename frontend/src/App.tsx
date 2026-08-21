import '../src/App.css'
import { Title } from './components/Title.tsx'
import { NewNote } from './components/NewNote.tsx'
import { AllNotes } from './components/AllNotes.tsx'
import { useState, useEffect } from 'react'
import axios from 'axios'

export interface Note {
  id: string;
  note: string; 
}; 

function App() {
  const [notes, setNotes] = useState<Note[]>([]);


  useEffect(() => {
    const fetchData = async () => {
      try {
          const res = await axios.get('http://127.0.0.1:8000/notes/');
          setNotes(res.data); 
      } catch(error){
          console.error(error)
      }
    }

    fetchData(); 
  }, []);

  
  return (
    <>
    <div className='flex flex-col items-center justify-center gap-10'>
        <Title />
        <NewNote  allNotes={notes} setNotes={setNotes}/> 
        <AllNotes allNotes={notes} setNotes={setNotes}/> 
    </div>

    </>
  )
}

export default App
