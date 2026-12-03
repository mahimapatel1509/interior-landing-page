import React, { Children, createContext, useState } from 'react'

export const LoginStatus = createContext();

 function Authentication({children}) {
     const [isAuthenticated,setIsAuthenticated]  = useState( localStorage.getItem("isAuthenticated") === "true")
  return (
    <>
           <LoginStatus.Provider value={{isAuthenticated,setIsAuthenticated}}>
     {children}
      </LoginStatus.Provider>
    </>
  )
}


export default Authentication;