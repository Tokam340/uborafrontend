import React, {createContext} from "react";

import {tabP, tabO, submit} from '../screens/TestCE/index.js';

export const ConstantesContext = createContext();

export const ConstantesProvider = ({children}) =>{
    const constante1 = tabO;
    const constante2 = tabP;
    const constante3 = submit();


    return(
        <ConstantesContext.Provider value={{constante1, constante2, constante3}}>
            {children}
        </ConstantesContext.Provider>
    );
};