
import { combineReducers, createStore } from 'redux'
// import { products } from './data'
import productReducer from './productReducer.js'
import cartReducer, { addProductQuantityToCart, addProductToCart, removeProductFromCart, removeProductQuantityFromCart } from './cartReducer.js'
import wishlistReducer, { addProductToWishlist, removeProductFromWishlist } from './wishlistReducer.js'


const reducers =  combineReducers({
    cartProducts: cartReducer,
    wishlistProducts: wishlistReducer,
    products: productReducer
})

// const initialState = {
//     products: products,
//     cartItems: [],
//     wishList: []
// }



const ADD_TO_CART ='addToCart'
const REMOVE_FROM_CART ='removeFromCart'
const ADD_QUANTITY_FROM_CART = "addQuantityFromCart"
const REMOVE_QUANTITY_FROM_CART = "removeQuantityFromCart"


const ADD_TO_WISHLIST = "addToWishList" 
const REMOVE_FROM_WISHLIST = "removeFromWishList" 



// const productReducer = (state=initialState,action) => {
//     console.log(action)
//     switch(action.type){
//         case ADD_TO_CART  : 
//             return {...state, cartItems:[...state.cartItems, action.payload]}
//         case REMOVE_FROM_CART  : 
//             return {...state, cartItems: state.cartItems.filter((item)=>item.productId !== action.payload.productId)}
//         case ADD_QUANTITY_FROM_CART  : 
//             return {...state, cartItems: state.cartItems.map((item)=>{
//                 if(item.productId === action.payload.productId) return {
//                     ...item, quantity: item.quantity + action.payload.quantity
//                 }

//                 return item
//             }
//             )}
//         case REMOVE_QUANTITY_FROM_CART  : 
//             return {...state, cartItems: state.cartItems.map((item)=>{
//                 if(item.productId === action.payload.productId ) return {
//                     ...item, quantity: item.quantity - action.payload.quantity
//                 }
//                 return item
//             })
//             .filter((cartItem=>cartItem.quantity>0))
//         }
//         case ADD_TO_WISHLIST : 
//             return {...state, wishList:[...state.wishList, action.payload.productId]}
//         case REMOVE_FROM_WISHLIST : 
//             return {...state, wishList: state.wishList.filter((item)=>item !== action.payload.productId)}

//     }
//     return state
// }



// export const store = createStore(productReducer,window.__REDUX_DEVTOOLS_EXTENSION__ && window.__REDUX_DEVTOOLS_EXTENSION__())

export const store = createStore(reducers ,window.__REDUX_DEVTOOLS_EXTENSION__ && window.__REDUX_DEVTOOLS_EXTENSION__())

store.subscribe(()=>{
    console.log(store.getState())
})


// store.dispatch(addProductToCart(3, 1))
// store.dispatch(addProductToCart(4, 3))
// store.dispatch(addProductToCart(6, 4))
// store.dispatch(addProductToCart(7, 2))

// store.dispatch(removeProductFromCart(7, 2))

// store.dispatch(removeProductFromCart(4, 2))

// store.dispatch(addProductQuantityToCart(3, 2))
// store.dispatch(removeProductQuantityFromCart(6, 2))


// store.dispatch(addProductToWishlist(5))
// store.dispatch(addProductToWishlist(6))

// store.dispatch(addProductToWishlist(19))


// store.dispatch(removeProductFromWishlist(6))

// store.dispatch(removeProductFromWishlist(5))


// store.getState()