import Item from './Item'
import Boomerang from '../image/BotW_Lizal_Tri-Boomerang_Icon.png'
import Luminosity from '../image/LuminosityCollection.gif'
import { useReducer } from 'react'
import Cart from './Cart'
import { type } from '@testing-library/user-event/dist/type'
import Checkout from './Checkout'
//import Checkout from
export default function Shop({loginmessage, location, order, returntoshop}) {
    const emptycart = {
        'item' : [],
        'total':0,
        'itemcount':0
        
    }
    const initialitemstatus = {
        'item1':false,
        'item2':false,
        'item3':false,
        'item4':false
        
    }
    const [buystatus, dispatch2] = useReducer(reducer2, initialitemstatus)
    function reducer2(buystatus, action2){
        switch(action2.type){
            case '1':
                return {...buystatus, item1:true}
            case '2':
                return {...buystatus, item2:true}
            case '3':
                return {...buystatus, item3:true}
            case '4':
                return {...buystatus, item4:true}
            case '5':
                return {...buystatus, item1:false}
            case '6':
                return {...buystatus, item2:false}
            case '7':
                return {...buystatus, item3:false}
            case '8':
                return {...buystatus, item4:false}
            case 'RESET':
                return initialitemstatus
            default:
                return buystatus
        }
        
    }
    const loginstatus = loginmessage
    if (loginstatus === false){
        dispatch({type:'RESET'})
        dispatch2({type:'RESET'})
    }
    const [cart, dispatch] = useReducer(reducer, emptycart)
    function reducer(cart, action){
        switch (action.type) {
            case 'ADD':
                if (action.payload.name === 'Ravioli'){
                    dispatch2({type:'1'})
                } else if (action.payload.name === 'Boomerang'){
                    dispatch2({type:'2'})
                } else if (action.payload.name === 'Banana'){
                    dispatch2({type:'3'})
                } else if (action.payload.name === '1.200.000.000 Luminosity Lamp'){
                    dispatch2({type:'4'})
                }
                return {...cart, item:[...cart.item, action.payload.name], total:cart.total + action.payload.price, itemcount:cart.itemcount + 1}
            case 'REMOVE':
                if (action.payload.name === 'Ravioli'){
                    dispatch2({type:'5'})
                } else if (action.payload.name === 'Boomerang'){
                    dispatch2({type:'6'})
                } else if (action.payload.name === 'Banana'){
                    dispatch2({type:'7'})
                } else if (action.payload.name === '1.200.000.000 Luminosity Lamp'){
                    dispatch2({type:'8'})
                }
                return {...cart, item:cart.item.filter((e) => e !== action.payload.name), total:cart.total - action.payload.price, itemcount:cart.itemcount - 1}
            case 'RESET':
                return emptycart
            default:
                return cart
        }
    }
    return (
        <>
        {location == 'shop' && 
        <>
        <h1>The Greatest Shop That Ever Exist</h1>
        <div className='container'>
            <Item image='https://static.wikia.nocookie.net/9033f2d0-ae8c-41b8-81c6-f6c52d99d4ae/scale-to-width/755' name='Ravioli' price='6000' command={(e)=> dispatch({type:'ADD', payload:{name: 'Ravioli', price:6000}})} isbought={buystatus.item1} command2={(e)=> dispatch({type:'REMOVE', payload:{name: 'Ravioli', price:6000}})}/>
            <Item image={Boomerang} name='Boomerang' price='36000' command={(e)=> dispatch({type:'ADD', payload:{name: 'Boomerang', price:36000}})} isbought={buystatus.item2} command2={(e)=> dispatch({type:'REMOVE', payload:{name: 'Boomerang', price:36000}})}/>
            <Item image='https://mario.wiki.gallery/images/thumb/8/86/DKB_Banandium_Gems.png/200px-DKB_Banandium_Gems.png' name='Banana' price='777777'command={(e)=> dispatch({type:'ADD', payload:{name: 'Banana', price:777777}})} isbought={buystatus.item3} command2={(e)=> dispatch({type:'REMOVE', payload:{name: 'Banana', price:777777}})}/>
            <Item image={Luminosity} name='1.200.000.000 Luminosity Lamp' price='1200000000' command={(e)=> dispatch({type:'ADD', payload:{name: '1.200.000.000 Luminosity Lamp', price:1200000000}})} isbought={buystatus.item4} command2={(e)=> dispatch({type:'REMOVE', payload:{name: '1.200.000.000 Luminosity Lamp', price:1200000000}})}/>
        </div>
        <button onClick={() => dispatch({type:'RESET'})}>Reset Cart</button>
        </>}
        {location == 'cart' && <Cart carts={cart.item} cost={cart.total} checkout={order}/>}
        {location == 'checkout' && <Checkout Total={cart.itemcount} cost={cart.total} command={returntoshop}/>}
        </>
    )
}