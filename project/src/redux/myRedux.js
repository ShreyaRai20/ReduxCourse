export function myCreateStore(fn){
    let state;

    const store = {
        getState(){ return state},
        dispatch(action){fn(action)},
        subcribe(){}
    }

    return store
}