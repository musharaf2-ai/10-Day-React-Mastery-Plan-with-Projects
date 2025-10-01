import React, { useState } from 'react'

function CreateArea(props) {
    const [note, setNote] = useState({
        title: "",
        content: ""
    })


    function handleChange(event) {
        const { name, value } = event.target;
        setNote(prevNote => {
            return {
                ...prevNote,
                [name]: value
            }
        })
    }
    function submitNote(event) {
        event.preventDefault();
        console.log("Note submitted:", note);
        props.onAdd(note);
        setNote({
            title: "",
            content: ""
        });
    }

    return (
        <div className='create-area flex flex-col items-center mt-4 border-4 border-gray-200 p-4 rounded-lg shadow-lg w-1/2 mx-auto'>
            <form className='flex flex-col w-1/2'>
                <input className='border border-gray-300 p-2 mb-2' type="text" placeholder='Write your Title....' name='title' value={note.title} onChange={handleChange} />
                <textarea className='border border-gray-300 p-2 mb-2' name="content" placeholder='Write your content....' value={note.content} onChange={handleChange}  ></textarea>
                <button className='bg-blue-500 text-white p-2 rounded ' onClick={submitNote}>Add</button>
            </form>
        </div>
    )
}

export default CreateArea
