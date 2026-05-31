// src/reducer/taskReducer.js

// -----------------------------------------------------------
// INITIAL STATE
// This is what the task list looks like when the app first
// loads and localStorage has nothing saved yet.
// -----------------------------------------------------------
export const initialState = {
    tasks: [],
    filter: 'all',
}

// -----------------------------------------------------------
// TASK REDUCER
// Takes the current state and an action object.
// Returns a brand new state — never mutates the old one.
//
// action.type  → what happened (a string like 'ADD_TASK')
// action.payload → the data that came with the action
// -----------------------------------------------------------
export function taskReducer(state, action) {
    switch (action.type) {

        // -------------------------------------------------------
        // ADD_TASK
        // Adds a new task to the end of the list.
        // payload: { text: "Buy groceries" }
        // -------------------------------------------------------
        case 'ADD_TASK': {
            const newTask = {
                id: Date.now(),
                text: action.payload.text.trim(),
                completed: false,
                createdAt: new Date().toISOString(),
            }
            return {
                ...state,
                tasks: [...state.tasks, newTask],
            }
        }

        // -------------------------------------------------------
        // TOGGLE_TASK
        // Flips a task between completed and not completed.
        // payload: { id: 1234567890 }
        // -------------------------------------------------------
        case 'TOGGLE_TASK': {
            return {
                ...state,
                tasks: state.tasks.map((task) =>
                    task.id === action.payload.id
                        ? { ...task, completed: !task.completed }
                        : task
                ),
            }
        }

        // -------------------------------------------------------
        // DELETE_TASK
        // Removes a task from the list permanently.
        // payload: { id: 1234567890 }
        // -------------------------------------------------------
        case 'DELETE_TASK': {
            return {
                ...state,
                tasks: state.tasks.filter((task) => task.id !== action.payload.id),
            }
        }

        // -------------------------------------------------------
        // SET_FILTER
        // Changes which tasks are shown: 'all', 'active', 'completed'
        // payload: { filter: 'active' }
        // -------------------------------------------------------
        case 'SET_FILTER': {
            return {
                ...state,
                filter: action.payload.filter,
            }
        }

        // -------------------------------------------------------
        // CLEAR_COMPLETED
        // Removes all completed tasks at once.
        // No payload needed.
        // -------------------------------------------------------
        case 'CLEAR_COMPLETED': {
            return {
                ...state,
                tasks: state.tasks.filter((task) => !task.completed),
            }
        }

        // -------------------------------------------------------
        // Default — return state unchanged if unknown action
        // -------------------------------------------------------
        default:
            return state
    }
}