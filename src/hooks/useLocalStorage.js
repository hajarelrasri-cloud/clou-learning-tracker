import { useState, useEffect, useRef } from 'react';

function useLocalStorage(key, initialValue) {
    // Reference to the current key to detect changes
    const previousKeyRef = useRef(key);

    const [storedValue, setStoredValue] = useState(() => {
        try {
            const item = window.localStorage.getItem(key);
            return item ? JSON.parse(item) : initialValue;
        } catch (error) {
            console.log(error);
            return initialValue;
        }
    });

    // Reset state if key changes (multi-user support)
    useEffect(() => {
        if (previousKeyRef.current !== key) {
            try {
                const item = window.localStorage.getItem(key);
                setStoredValue(item ? JSON.parse(item) : initialValue);
                previousKeyRef.current = key;
            } catch (error) {
                console.log(error);
            }
        }
    }, [key, initialValue]);

    const setValue = (value) => {
        try {
            const valueToStore = value instanceof Function ? value(storedValue) : value;
            setStoredValue(valueToStore);
            window.localStorage.setItem(key, JSON.stringify(valueToStore));
        } catch (error) {
            console.log(error);
        }
    };

    return [storedValue, setValue];
}

export default useLocalStorage;
