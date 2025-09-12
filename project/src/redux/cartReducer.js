
const ADD_TO_CART ='addToCart'
const REMOVE_FROM_CART ='removeFromCart'
const ADD_QUANTITY_FROM_CART = "addQuantityFromCart"
const REMOVE_QUANTITY_FROM_CART = "removeQuantityFromCart"


export const addProductToCart = (productId, quantity) => {
    return {type:ADD_TO_CART , payload:{productId, quantity}}
}

export const removeProductFromCart = (productId, quantity) => {
    return {type:REMOVE_FROM_CART , payload:{productId, quantity}}
}
export const addProductQuantityToCart = (productId, quantity) => {
    return {type:ADD_QUANTITY_FROM_CART , payload:{productId, quantity}}
}
export const removeProductQuantityFromCart = (productId, quantity) => {
    return {type:REMOVE_QUANTITY_FROM_CART , payload:{productId, quantity}}
}

export default function cartReducer(state=[], action){
        switch(action.type){
        case ADD_TO_CART  : 
            return [...state, action.payload]
        case REMOVE_FROM_CART  : 
            return state.filter((item)=>item.productId !== action.payload.productId)
        case ADD_QUANTITY_FROM_CART  : 
            return state.map((item)=>{
                if(item.productId === action.payload.productId) return {
                    ...item, quantity: item.quantity + action.payload.quantity
                }
                return item
            }
            )
        case REMOVE_QUANTITY_FROM_CART  : 
            return state.map((item)=>{
                if(item.productId === action.payload.productId ) return {
                    ...item, quantity: item.quantity - action.payload.quantity
                }
                return item
            })
            .filter((cartItem=>cartItem.quantity>0))

    }
    return state
}