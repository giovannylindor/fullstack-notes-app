import { useEffect, useState } from "react";
import axios from "axios";

export interface Note {
    id: number; 
    note: string;
};


export const AllNotes = () => {
    const [notes, setNotes] = useState<Note[]>([]);


    function Button({id}: {id: number}) {

        const deleteNote = async () =>{
            const res = await axios.delete(`http://127.0.0.1:8000/notes?id=${id}`);
            const data = res.data;
            setNotes(data); 
        }

        const handleClick = () => {
            console.log(id);
            deleteNote(); 
        }
        return(
            <>
                <button className="border rounded-sm cursor-pointer" onClick={handleClick}>Delete Note</button>
            </>
        )
    }



    useEffect(() => {
        const fetchData = async () => {
            const response = await axios.get('http://127.0.0.1:8000/notes');
            const data = response.data; 
            setNotes(data);
        };

        fetchData();
    },[]);


    return (
        <>
            <h1 className="text-center">All Notes</h1>
            { notes.map((note) => 
            <>
            <div>
                <p key={note.id} >{note.note}</p>
                <Button id={note.id}/>
            </div>
            </>
            )}
        </>
    );
}