import {  useState } from "react";
import type { Note } from "../App";
import type { Dispatch, SetStateAction } from "react";
import axios from "axios";

export const NewNote = ({ allNotes, setNotes}: {allNotes: Note[], setNotes: Dispatch<SetStateAction<Note[]>>}) => {
    const [newNote, setNewNote] = useState<string>("");  



    const sendNote = async () => {
        try {
            const res = await axios.post(`http://127.0.0.1:8000/notes/`, {
                id: crypto.randomUUID(),
                note: newNote
            });
            setNewNote("");
            setNotes([...allNotes, res.data]); 
            console.log(res.data); 
        } catch (error) {
            console.error(error); 
        }
    }

    const handleClick = () => {
        sendNote(); 

    }


    return (
        <>
            <div className="flex items-center justify-center flex-col gap-5">
                    <textarea value={newNote} name="" id="" cols={33} rows={5} className="border-2" onChange={(e) => setNewNote(e.target.value)}></textarea>
                    <button className="border-2 p-1 rounded-4xl cursor-pointer" onClick={handleClick}>Create Note</button>
            </div>
        </>
    );
}