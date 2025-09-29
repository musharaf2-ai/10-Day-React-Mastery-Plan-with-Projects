import React, { useState } from 'react'

function TodoItems(props) {
    
    const handleClick = () => {
        
    };
    return (
        <div>
            <li key={props.id}>{props.text}</li>
        </div>
    )
}

export default TodoItems
