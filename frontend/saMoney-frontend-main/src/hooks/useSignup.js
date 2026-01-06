import { useState } from 'react';
import { useAuthContext } from './useAuthContext.js';

export const useSignup = () => {
	const [error, setError] = useState(null);
    const [isLoading, setIsLoading] = useState(null);
    const { dispatch } = useAuthContext();
    const signup = async (hotennv, email, matkhau, sdt, phanquyen) => {
        setIsLoading(true);
        setError(null);
        console.log(hotennv, email, matkhau, sdt, phanquyen);
        const response = await fetch('http://localhost:4000/api/user/signup', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({hotennv, email, matkhau, sdt ,phanquyen})
        });

        const json = await response.json();
        if(!response.ok) {
            setIsLoading(false);
            setError(json.error);
        }

        if(response.ok) {
            // save the user to local storage
            localStorage.setItem('user', JSON.stringify(json));
            // update the auth context
            dispatch({type: 'LOGIN', payload: json});
            setIsLoading(false);
        }
    }

    return { signup, isLoading, error };
}


