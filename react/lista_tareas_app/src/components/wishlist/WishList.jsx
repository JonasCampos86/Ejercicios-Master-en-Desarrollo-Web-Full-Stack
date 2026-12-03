import React, { useEffect, useState} from "react";
import List from "./List";
import Form from "./Form";
import useApi from "../hooks/useApi";

const WishList = () => {

    const [wishList, setWishList] = useState([]);
    const [loadingError, setLoadingError] = useState("");
    const api = useApi();

    const loadWishList =async () => {
        setLoadingError(""); // Reset the error state before loading

        try {
            const data = await api.get("/wishlist/");
            setWishList(data);

        } catch (error) {
            console.error('Error:', error);
            setLoadingError('Error al cargar la lista de deseos');

        }
    };

    useEffect(() => {
        loadWishList();
    }, []);


    return (
        <div>
           <Form onSuccess={loadWishList} />
           <List items={wishList} error={loadingError} />
            
        </div>
    );
}

export default WishList;
