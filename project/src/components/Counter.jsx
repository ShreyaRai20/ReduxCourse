
import reactLogo from '../assets/react.svg'
import viteLogo from '/vite.svg'
import { useReducer, useState } from 'react'

const reducer = (state, action) => {
    if (action.payload.type === 'increment') {
        return { ...state, count: state.count + action.payload.val }
    }
}

function Counter() {
    const [state, setState] = useState({ count: 0, timer: "timer" })


    const [countState, dispatch] = useReducer(reducer, { count: 0, timer: "timer" })

    const handleClick = () => {
        dispatch(
            {
                payload: {
                    type: 'increment',
                    val: 1
                }
            }
        )
    }

    return (
        <>
            <div>
                <a href="https://vite.dev" target="_blank">
                    <img src={viteLogo} className="logo" alt="Vite logo" />
                </a>
                <a href="https://react.dev" target="_blank">
                    <img src={reactLogo} className="logo react" alt="React logo" />
                </a>
            </div>
            <h1>Vite + React</h1>
            <div className="card">
                <button onClick={
                    () => {
                        state.count = state.count + 1
                        console.log(state)
                    }
                }>
                    {/* non mutating way */}
                    count is {state.count}
                </button>
                <button onClick={() => setState({ ...state, count: state.count + 1 })}>
                    {/* non mutating way */}
                    count is {state.count}
                </button>
                <button onClick={() => setState((prevstate) => ({ ...prevstate, count: prevstate.count + 1 }))}>
                    {/* non mutating way */}
                    count is {state.count}
                </button>
                <p>
                    Edit <code>src/App.jsx</code> and save to test HMR
                </p>
                <p>{state.timer}</p>
            </div >
            <p className="read-the-docs">
                Click on the Vite and React logos to learn more
            </p>
            <div>
                <h1> increment decrement count using useReducer </h1>
                <button onClick={handleClick}>
                    {countState.count}
                </button>

            </div>
        </>
    )
}

export default Counter
