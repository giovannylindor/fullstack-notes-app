import {  useState } from "react";
import axios from "axios";
//import type { Note } from "./AllNotes";




export const NewNote = () => {
    const [note, setNote] = useState<string>("");
    const [id, setID] = useState<number>(0);  
    //const [noteObj, setNoteObj] = useState<Note[]>([]);


    const sendNote = async () => {
        try {

            const res = await axios.post(`http://127.0.0.1:8000/notes/`, {
                id: id,
                note: note
            });
            console.log(res.data); 
        } catch (error) {
            console.error(error); 
        }
    }

    const handleClick = () => {
        setID((n) => n + 1);
        sendNote(); 
    }

    return (
        <>
            <div className="flex items-center justify-center flex-col gap-5">
                    <textarea name="" id="" cols={33} rows={5} className="border-2" onChange={(e) => setNote(e.target.value)}></textarea>
                    <button className="border-2 p-1 rounded-4xl cursor-pointer" onClick={handleClick}>Create Note</button>
            </div>

        </>
    );
}