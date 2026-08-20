import { useEffect, useState } from "react";
import axios from "axios";


export const AllNotes = () => {
    const [jsondata, setJsonData] = useState('');

    useEffect(() => {
        const fetchData = async () => {
            const response = await axios.get('http://127.0.0.1:8000');
            const data = response.data.message; 
            setJsonData(data); 
        };

        fetchData();
    },[]);


    return (
        <>
            <h1 className="text-center">All Notes</h1>
            <p>{jsondata}</p>
        </>
    );
}