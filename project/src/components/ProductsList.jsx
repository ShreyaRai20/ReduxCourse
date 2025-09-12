import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { addProductToCart, removeProductFromCart } from '../redux/cartReducer'
import { addProductToWishlist, removeProductFromWishlist } from '../redux/wishlistReducer'

function ProductsList() {
    const products = useSelector((state) => state.products.products)
    const dispatch = useDispatch()

    const [wishlistToggle, setWishlistToggle] = useState(false)

    const addToCart = (id) => {
        dispatch(addProductToCart(id, 1))
    }

    const removeFromCart = (id) => {
        dispatch(removeProductFromCart(id, 1))
    }

    const wishList = (id) => {
        setWishlistToggle((prev => !prev))

        if (wishlistToggle) {
            dispatch(addProductToWishlist(id))
        } else {
            dispatch(removeProductFromWishlist(id))
        }
    }


    return (
        <div>
            {products.map(({ id, title, price, description, category, image }) => {
                return (
                    <div key={id}>
                        <span>{title}</span>
                        <img src={image} height={"100px"} width={"100px"} />
                        <span>{description}</span>
                        <span>price: {price}</span>
                        <span>{category}</span>
                        <button style={{ backgroundColor: "green" }} onClick={() => addToCart(id)}>add to cart</button>
                        <button style={{ backgroundColor: "red" }} onClick={() => removeFromCart(id)}>remove to cart</button>
                        <button style={{ backgroundColor: "pink" }} onClick={() => wishList(id)}>wishlist</button>
                    </div>
                )
            })}
        </div>
    )
}

export default ProductsList
