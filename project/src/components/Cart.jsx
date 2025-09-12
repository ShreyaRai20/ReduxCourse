import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { addProductQuantityToCart, removeProductQuantityFromCart } from '../redux/cartReducer'


function Cart() {
  const { products, cartProducts } = useSelector((state) => state)
  const dispatch = useDispatch()

  const productsInCart = products.products.filter((product) =>
    cartProducts.some((cartItem) => cartItem.productId === product.id)
  );

  const increaseQuantity = (id, q) => {
    dispatch(addProductQuantityToCart(id, q))
  }

  const decreaseQuantity = (id, q) => {
    dispatch(removeProductQuantityFromCart(id, q))
  }

  return (
    <div>
      <h1>Cart</h1>
      {productsInCart.map(({ id, title, price, description, category, image }) => {
        return (
          <div key={id}>
            <span>{id}</span>
            <span>{title}</span>
            <img src={image} height={"100px"} width={"100px"} />
            <span>{description}</span>
            <span>price: {price}</span>
            <span>{category}</span>
            <button onClick={() => increaseQuantity(id, 1)}> +</button>
            <button onClick={() => decreaseQuantity(id, 1)}> -</button>

          </div>
        )
      })}
    </div >
  )
}

export default Cart
