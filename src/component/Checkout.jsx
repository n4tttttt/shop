import { useState } from "react"
export default function Checkout({Total, cost, command}) {
    
    return (
        <>
        <h1>The Greatest Checkout That Ever Exist</h1>
        <h2>Purchased Items: {Total}</h2>
        <h2>Total Price: {cost}</h2>
        <h2>Status: Processing</h2>
        <button onClick={command}>Continue Shopping</button>
        </>
    )
}
