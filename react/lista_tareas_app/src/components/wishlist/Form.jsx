import  { useState} from "react";
import useApi from "../hooks/useApi";

const wishListSaveEndPoint = 'https://academia.conquerblocks.com/playground/api/v1/wishlist/';

const Form = ({ onSuccess }) => {

    const api = useApi(wishListSaveEndPoint);

    const [formState, setFormState] =useState({
        text:"",
        error:"",
        loading:false
    }
    );

    const handleInputChange = (e) => {
        setFormState({
            ...formState,
            text: e.target.value,
            error: ""
        });
    };

   

    const onSubmit = async (e) => {
        e.preventDefault();
         setFormState({
                ...formState,
                loading: true,
                error: ""
            });
        try {
           
            const payload = {
                text: formState.text
            };
          
            const {text} = await api.post("/wishlist/", payload);
            
            setFormState({
                ...formState,
                text: text,
                loading: false
            });

            if (onSuccess) {
                onSuccess();
            }

        } catch (error) {
            console.error('Error:', error);
            setError(error.message);
        }

        finally {
            setFormState((prevState) => ({
                ...prevState,
                loading: false
            }));
        }
    };

    const setError = (error = "") => {
        setFormState((prevState) => ({
            ...prevState,
            error: error
        }));
    };

    return (
        <form className="flex flex-col items-center mb-4" onSubmit={onSubmit}>
            <input
                type="text"
                placeholder="Agregar un nuevo deseo"
                className="border border-gray-300 rounded-lg p-2 mb-2 w-full max-w-md"
                value={formState.text}
                onChange={handleInputChange}
            />
            {formState.error && (
                <div className="text-black text-center bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative" role="alert">
                    <span className="block sm:inline">{formState.error}</span>
                </div>
            )}
            <button
                type="submit"
                className="bg-blue-500 text-white rounded-lg px-4 py-2 hover:bg-blue-600 mt-2 disabled:opacity-50 "
                disabled={formState.loading}>
                {formState.loading ? "Guardando..." : "Agregar a la lista de deseos"}
            </button>
        </form> 
    )
}


export default Form;