let state = {
    count:0,
    age:23
}

const prevVal = state
console.log(state)

console.log(prevVal === state)

function changeCount(){
    
    // mutating state
    // state.count += 1
    // console.log(state.count)

    // not mutating state
    state = {...state,count : state.count+1}
}


changeCount()
console.log(state)
changeCount()
console.log(state)
changeCount()
console.log(state)


console.log(`prevState: `, prevVal) 
console.log(`prevState: ${prevVal}`) // prevVal => .tostring gives [object, object]
console.log(prevVal === state)

// +++++++++++++++++++++++++++++++++++++++++++++++++++++++++


function stateUpdater(state,action){
    if(action.type === "increment"){
        return {...state,count : state.count+1}
    }
    else if(action.type === "decrement"){
        return {...state,count : state.count-1}
    }
    else if(action.type === "incrementBy"){
        return {...state,count : state.count+action.payload.val}
    }
    else if(action.type === "reset"){
        return {...state,count : 0}
    }
    return state
}


// redux does?

let newState = stateUpdater({count:0},{type:"increment"})
console.log(newState)
newState = stateUpdater(newState,{type:"increment"})
console.log(newState)
newState = stateUpdater(newState,{type:"decrement"})
console.log(newState)
newState = stateUpdater(newState,{type:"incrementBy", payload:{val:23}})
console.log(newState)
newState = stateUpdater(newState,{type:"reset"})
console.log(newState)
newState = stateUpdater(newState,{type:"incrementBy", payload:{val:100}})
console.log(newState)

newState = stateUpdater(newState,{type:"incrementBy", payload:{val:25}})
console.log(newState)



