import Header from './component/Header';
import Login from './component/Login';
import Shop from './component/Shop';
import './App.css';
import { createContext, useContext, useState } from "react";
import { useReducer } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";


function App() {
  const authcontext = createContext()
  function useAuth(){
    return useContext(authcontext)
  }
      const initialstate = {
          'Email':'',
          'User':'',
          'Password':'',
          'isAuthenticated':false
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
                  return {...state, User:'e', isAuthenticated:true}
              default:
                  return state
          }
      }
      function handlesubmit(e) {
          e.preventDefault()
          if (state.Email !== "e@e.com" && state.Password !== 'eeeeeeee'){
              seterror('Invalid')
          }else{
            seterror('')
            dispatch({type:'LOGIN'})
          }
      }
      /*
  function ProtectedRoute({ children }) {
    const { state } = useAuth();
    if (!state.isAuthenticated) {
      return <Navigate to="/login" replace />;
    }
  return children;
  }*/
  return (
    <>
    <Header/>
    <authcontext.Provider value={state.isAuthenticated}>
      <Login/>
    {/*<Login 
    dispatcher1={(e) => dispatch({type: "EMAIL", payload:e.target.value})}
    dispatcher2={(e) => dispatch({type: "PASSWORD", payload:e.target.value})}
    submit={handlesubmit}
    Error={error}
    a={state}/>*/}
    {/*
    <BrowserRouter>
    <Routes>
      <Route path='/products' element={
        <ProtectedRoute>
          <Shop/>
        </ProtectedRoute>
      }/>
    </Routes>
    </BrowserRouter>
    */}
    </authcontext.Provider>
    </>
  );
}

export default App;
