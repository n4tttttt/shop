import { type } from "@testing-library/user-event/dist/type";
import { useContext, useState, useEffect } from "react";
import { useReducer } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Shop from "./Shop";
import Cart from "./Cart";

export default function Login() {
    
    const initialstate = {
        'Email':'',
        'User':localStorage.getItem('user'),
        'Password':'',
        'isAuthenticated':localStorage.getItem('isAuthenticated') === 'true',
        'location':localStorage.getItem('location')
    }
    const [error, seterror] = useState("")
    const [state, dispatch] = useReducer (reducer, initialstate);
    function reducer(state, action) {
        switch(action.type){
            case 'EMAIL':
                return {...state, Email:action.payload}
            case 'PASSWORD':
                return {...state, Password:action.payload}
            case 'LOGIN':
                localStorage.setItem('isAuthenticated', 'true');
                localStorage.setItem('user', 'e');
                localStorage.setItem('location', 'shop');
                return {...state, User:'e', isAuthenticated:true, location:'shop'}
            case 'LOGOUT':
                localStorage.removeItem('isAuthenticated');
                localStorage.removeItem('user');
                localStorage.removeItem('location');
                return {...state, User: '', isAuthenticated: false, location:''}
            case 'SHOP':
                localStorage.setItem('location', 'shop');
                return {...state, location:'shop'}
            case 'CART':
                localStorage.setItem('location', 'cart');
                return {...state, location:'cart'}
            case 'CHECKOUT':
                localStorage.setItem('location', 'checkout');
                return {...state, location:'checkout'}
                return state
        }
    }
    function handlesubmit(e) {
        e.preventDefault()
        if (state.Email !== "e@e.com" || state.Password !== 'eeeeeeee'){
            seterror('Invalid')
        }else{
            seterror('')
            dispatch({type:'LOGIN'})
        }
    }
    return (
        <>
        {!state.isAuthenticated ? <form onSubmit={handlesubmit}>
            <label htmlFor="Email">Email:</label>
            <input value={state.Email} onChange={(e) => dispatch({type: "EMAIL", payload:e.target.value})} name="Email" placeholder="e@e.com"/>
            <label htmlFor="Password">Password:</label>
            <input type={"password"} value={state.Password} onChange={(e) => dispatch({type: "PASSWORD", payload:e.target.value})} name="Password" placeholder="eeeeeeee"/>
            <button type="submit">Submit</button>
            <div>{JSON.stringify(state)}</div>
        </form> :
        <>
        <h1>Welcome, {state.User}!</h1>
        <button onClick={() => dispatch({type:'SHOP'})}>Shop</button>
        <button onClick={() => dispatch({type:'CART'})}>Checkout</button>
        <button onClick={() => dispatch({type:'LOGOUT'})}>Log Out</button>
        <Shop loginmessage={state.isAuthenticated} location={state.location} order={() => dispatch({type:'CHECKOUT'})} returntoshop={() => dispatch({type:'SHOP'})}/>
        
        </>}
        {error !== '' && <div>{error}</div>}
        </>
    )
}