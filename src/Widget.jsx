import { useState } from 'react';

function Widget(){
    const [ error, setError ]= useState(null);

    const cargarDatos= async()=>{
        try{
            const res = await fetch('https://api.ejemplo.com/datos');
            if(!res.ok) throw new Error("Fallo en la API");
        }catch(err){
            setError(()=>{throw err;});
        }
    };

    if(error) return null;

    return <button onClick={cargarDatos}>cargar datos</button>;
}

export default Widget;
