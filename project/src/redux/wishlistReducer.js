
const ADD_TO_WISHLIST = "addToWishList" 
const REMOVE_FROM_WISHLIST = "removeFromWishList" 


export const addProductToWishlist = (productId) => {
    return {type:ADD_TO_WISHLIST , payload:{productId}}
}

export const removeProductFromWishlist  = (productId) => {
    return {type:REMOVE_FROM_WISHLIST , payload:{productId}}
}

export default function cartReducer(state=[], action){
        switch(action.type){
        case ADD_TO_WISHLIST : 
            return [...state, action.payload.productId]
        case REMOVE_FROM_WISHLIST : 
            return state.filter((item)=>item !== action.payload.productId)

        }

    return state
}