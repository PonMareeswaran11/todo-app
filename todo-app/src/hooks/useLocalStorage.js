// src/hooks/useLocalStorage.js

import { useState, useEffect } from 'react'

// -----------------------------------------------------------
// useLocalStorage
//
// A custom hook that works exactly like useState, but also
// automatically saves to and loads from localStorage.
//
// Usage:
//   const [value, setValue] = useLocalStorage('my-key', defaultValue)
//
// @param {string} key         - The localStorage key to save under
// @param {*}      initialValue - The default value if nothing is saved yet
// -----------------------------------------------------------
export function useLocalStorage(key, initialValue) {

    // -----------------------------------------------------------
    // STEP 1: Read from localStorage on first load.
    // useState accepts a function (lazy initializer) — this
    // function runs only once when the component first mounts,
    // so we don't re-parse localStorage on every render.
    // -----------------------------------------------------------
    const [storedValue, setStoredValue] = useState(() => {
        try {
            const item = window.localStorage.getItem(key)
            // If something was saved before, parse and return it.
            // If nothing was saved, use the initialValue.
            return item ? JSON.parse(item) : initialValue
        } catch (error) {
            // If localStorage is blocked or the data is corrupted,
            // fall back to the initialValue silently.
            console.warn(`useLocalStorage: could not read key "${key}"`, error)
            return initialValue
        }
    })

    // -----------------------------------------------------------
    // STEP 2: Save to localStorage every time storedValue changes.
    // useEffect runs after every render where storedValue changed.
    // -----------------------------------------------------------
    useEffect(() => {
        try {
            window.localStorage.setItem(key, JSON.stringify(storedValue))
        } catch (error) {
            console.warn(`useLocalStorage: could not write key "${key}"`, error)
        }
    }, [key, storedValue])

    // -----------------------------------------------------------
    // STEP 3: Return exactly like useState does — [value, setter]
    // -----------------------------------------------------------
    return [storedValue, setStoredValue]
}