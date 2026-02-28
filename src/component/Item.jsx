import { useState } from "react"

export default function Item({name, image, price, command, command2, isbought}) {
    
    
    return (
        <>
        <div className="item">
            <img src={image} alt="image" className="image"/>
            <div>{name}</div>
            <div>Rp. {price}</div>
            {isbought ? <button onClick={command2}>Remove</button> : <button onClick={command}>Add</button>}
        </div>
        </>
    )
}