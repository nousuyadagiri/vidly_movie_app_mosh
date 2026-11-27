import React, { createContext, useContext, useState } from 'react'

export const GlobalContext = createContext();

export const useGloablContext = ()=> useContext(GlobalContext);

const AppContext = ({children}) => {

const [name, setName]= useState("Chan Basha");
const [getMovieID, setGetMovieID] = useState();

function GetMoivieId(ID) {
   setGetMovieID(ID)
   console.log(ID, "gone")
} 
const context_data = {name, setName, getMovieID, GetMoivieId}

  return (
    <>
      <GlobalContext.Provider value={context_data}>
        {children}
      </GlobalContext.Provider>
    </>
  )
}

export default AppContext;
