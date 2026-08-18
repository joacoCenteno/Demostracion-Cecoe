import {createContext, useContext} from "react";
import axios from "axios";

const FormContext = createContext();

const API = "http://localhost:3000/api";

export const FormProvider = ({children}) => {
    const saveUser = async (userData) =>{
        try{
            await axios.post(`${API}/users`, userData);
            console.log("User saved successfully");
        } catch (error) {
            console.error("Error saving user:", error);
        }
    }
    return (
        <FormContext.Provider value={{ saveUser }}>
            {children}
        </FormContext.Provider>
    );
}

// eslint-disable-next-line react-refresh/only-export-components
export const useForm = () => useContext(FormContext);