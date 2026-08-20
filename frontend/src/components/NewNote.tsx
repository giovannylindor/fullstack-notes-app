import {  useState } from "react";

export const NewNote = () => {
    const [note, setNote] = useState("");
    const [notes, setAllNotes] = useState<string[]>([]);


    const handleClick = () => {
        setAllNotes((prev) => [...prev, note]);
    }

    return (
        <>
            <div className="flex items-center justify-center flex-col gap-5">
                    <textarea name="" id="" cols={33} rows={5} className="border-2" onChange={(e) => setNote(e.target.value)}></textarea>
                    <button className="border-2 p-1 rounded-4xl cursor-pointer" onClick={handleClick}>Create Note</button>
            </div>

            <div className="text-center mt-10">
                {notes.map((note) => (
                        <p key={crypto.randomUUID()}>{note}</p>
                ))}
            </div>



        </>
    );
}