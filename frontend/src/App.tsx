import '../src/App.css'
import { Title } from './components/Title.tsx'
import { NewNote } from './components/NewNote.tsx'
import { AllNotes } from './components/AllNotes.tsx'

function App() {
  
  return (
    <>
    <div className='flex flex-col items-center justify-center gap-10'>
        <Title />
        <NewNote /> 
        <AllNotes /> 
    </div>

    </>
  )
}

export default App
