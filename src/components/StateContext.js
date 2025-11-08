import { createContext, useContext } from "react";

// Context กลางสำหรับเก็บและแชร์ state
export const StateContext = createContext();

// ฮุคช่วยดึงค่าจาก StateContext ได้สะดวก
export const useStateValue = () => useContext(StateContext);

