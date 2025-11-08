import React, { useReducer } from "react";
import { StateContext } from "./StateContext";

// คอมโพเนนต์สำหรับห่อแอปด้วย StateContext เพื่อกระจาย state ทั่วทั้งแอป
export const StateProvider = ({ reducer, initialState, children }) => {
     const value = useReducer(reducer, initialState);

     return (
          <StateContext.Provider value={value}>
               {children}
          </StateContext.Provider>
     );
};