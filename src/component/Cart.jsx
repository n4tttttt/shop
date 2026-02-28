import { useState } from "react"
import { useEffect } from "react"
export default function Cart({carts, cost, checkout}) {
    const [empty, setempty] = useState('Empty')
    useEffect(() => {
        const id = setInterval(() => {
        if (empty == 'Empty'){
            setempty('Emty')
        } else if (empty == 'Emty'){
            setempty('mty')
        } else if (empty == 'mty'){
            setempty('mt')
        } else if (empty == 'mt'){
            setempty('')
        } else if (empty == ''){
            setempty('Empty')
        }
        }, 1000);
        return () => clearInterval(id);
        }, [empty]);
    return (
        <>
        <h1>The Greatest Cart That Ever Exist</h1>
        {carts.length !== 0 ? 
        <>
        <ul>
            {carts.map((text) => (
                <li key={text}><h1>{text}</h1></li>
            ))}
        </ul>
        <h1>Total: {cost}</h1>
        <button onClick={checkout}>Place Order</button>
        </> : 
        <h1>Your Cart is currently {empty}</h1>}
        </>
    )
}
