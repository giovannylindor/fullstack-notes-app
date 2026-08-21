import { type SetStateAction, type Dispatch } from "react";
import axios from "axios";
import type { Note } from "../App";


export const AllNotes = ({ allNotes, setNotes }: {allNotes: Note[], setNotes: Dispatch<SetStateAction<Note[]>>}) => {

    function Button({id}: {id: string}) {
        const deleteNote = async () =>{
            const res = await axios.delete(`http://127.0.0.1:8000/notes?id=${id}`);
            const data = res.data;
            setNotes(data); 
        }

        const handleClick = () => {
            deleteNote(); 
        }
        return(
            <>
                <button className="border rounded-sm cursor-pointer" onClick={handleClick}>Delete Note</button>
            </>
        )
    }

    return (
        <>
            <h1 className="text-center">All Notes</h1>
            { allNotes.map((note) => 
            <>
            <div>
                <p>{note.note}</p>
                <Button id={note.id}/>
            </div>
            </>
            )}
        </>
    );
}