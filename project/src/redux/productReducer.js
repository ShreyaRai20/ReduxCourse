import { products } from './data'

const initialState = {
    products: products,
    cartItems: [],
    wishList: []
}


export default function productReducer(state=initialState){
    return state
}