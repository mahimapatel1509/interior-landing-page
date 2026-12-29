import React, { useContext } from 'react'
import { AuthContext } from '../context/Authentication'
import { Navigate, Outlet, useLocation } from 'react-router-dom';

export default function ProtectedRoute() {
    const {isAuthenticated,loading} = useContext(AuthContext);
    const location = useLocation()


    if(loading){
        return <div className='text-center py-10'>Check Authentication...</div>
    }

if(!isAuthenticated){
    return( <Navigate to="/login"
    state={{from : location.pathname}}
    replace
     />
    )
}
  return <Outlet/>;
}
