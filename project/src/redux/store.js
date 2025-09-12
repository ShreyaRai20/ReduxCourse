import {createStore} from 'redux'


const INCREMENT = "increment"
const DECREMENT = "decrement"
const INCREMENT_BY = "incrementBy"
const DECREMENT_BY ="decrementBy"
const RESET = "reset"

function stateUpdater(state = {count:0},action){
    // if(action.type ===INCREMENT){
    //     return {...state,count : state.count+1}
    // }
    // else if(action.type === DECREMENT){
    //     return {...state,count : state.count-1}
    // }
    // else if(action.type === INCREMENT_BY){
    //     return {...state,count : state.count+action.payload.val}
    // }
    // else if(action.type === DECREMENT_BY){
    //     return {...state,count : state.count-action.payload.val}
    // }
    // else if(action.type === RESET){
    //     return {...state,count : 0}
    // }
    // return state

    switch(action.type){
        case (INCREMENT):{
            return {...state,count : state.count+1}
        }
        case (DECREMENT):{
            return {...state,count : state.count-1}
        }
        case (RESET):{
            return {...state,count : 0}
        }
        case (INCREMENT_BY): {
        return {...state,count : state.count+action.payload.val}
        }
        case (DECREMENT_BY): {
        return {...state,count : state.count-action.payload.val}
     }
     default: {
        return state
     }
    }

}


const store = createStore(stateUpdater,
    window.__REDUX_DEVTOOLS_EXTENSION__ && window.__REDUX_DEVTOOLS_EXTENSION__()
)

console.log(store)

store.subscribe(()=>{
    console.log(store.getState())
})

// dispatch(action)

// store.dispatch({type:INCREMENT})

// store.dispatch({type:INCREMENT})

// store.dispatch({type:INCREMENT})

// store.dispatch({type:INCREMENT})

// store.dispatch({type:INCREMENT_BY,payload:{ val:20}
// })

// store.dispatch({type:DECREMENT_BY,payload:{ val:10}
// })


// setInterval(()=>{
//     store.dispatch({type:DECREMENT
// })
// },2000)

// unsubscribe()

export default store
