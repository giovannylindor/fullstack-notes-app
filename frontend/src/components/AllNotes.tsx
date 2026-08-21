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

    function EditButton({id}: {id: string}){
        const editNote = () => {
            let newNote = prompt("Enter Note: ");

            if(newNote === '' || newNote == ' ') {
                alert("Note cannot be empty!")
                newNote = prompt("Enter Note: ");
            }
            return newNote; 
        }

        //change note
        const handleClick = async () => {
            let editedNote = editNote(); 
            const res = await axios.put(`http://127.0.0.1:8000/notes/?id=${id}&new_note=${editedNote}`);
            setNotes(res.data); 
            };

        return(
            <>
                <button className="border rounded-sm cursor-pointer" onClick={handleClick}>Edit Note</button>
            </>
        );
    }


    return (
        <>
            <h1 className="text-center">All Notes</h1>
            { allNotes.map((note) => 
            <>
            <div className="flex flex-col gap-2">
                <p>{note.note}</p>
                <Button id={note.id}/>
                <EditButton id={note.id} />
            </div>
            </>
            )}
        </>
    );
}