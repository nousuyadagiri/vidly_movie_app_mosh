import React, { createContext, useContext, useRef, useState} from 'react';

export const FunctionContext = createContext();

export const FunctionContextProvider = ({ children }) => {
    const [viewsPassword, setViewsPassword] = useState(false);
    const [errors, setErrors] = useState({});
    
    // target the particual input element
    const passwordViewRef = useRef(null);

    // to see the passowrd in input tags
    const viewPassword = () => {
        passwordViewRef.current.type = passwordViewRef.current.type === "password" ? "text" : "password";
        setViewsPassword(!viewsPassword);
    };

    // validating the error
    const validateProperty=({name, value})=> {
        if(name === "email") {
            if(value.trim() === "") return "email is required";
        }
        if(name === "password") {
            if(value.trim() === "") return "Password is required";
        }
    }

    // to handle change all input tags  
    const handleChange = (e, setNewForm) => {
        const { name, value } = e.target;
        setNewForm((prevForm) => ({ ...prevForm, [name]: value }));

        const errorMessage = validateProperty(e.target);
        if (errorMessage) errors[e.target.name]=errorMessage;
        else delete errors[e.target.name];
    };

    

    return (
        <FunctionContext.Provider value={{ handleChange, passwordViewRef, errors, setErrors, viewPassword, viewsPassword}}>
            {children}
        </FunctionContext.Provider>
    );
};

// custom hook for reuseable functionalities
export const useFunctionContext = () => {
    return useContext(FunctionContext)
};
