
import './App.css'
import Cart from './components/Cart.jsx'
import Counter from './components/counter'
import ProductsList from './components/ProductsList'

function App() {
  // const count = useSelector((state) => state.count)

  // const handleClick = (e) => {
  //   e.preventDefault()
  //   dispatch({ type: "increment" })
  // }




  return (
    <>
      {/* <Counter />
      {count}
      <button onClick={(e) => { handleClick(e) }}>Increase</button> */}

      <ProductsList />
      <Cart />

    </>
  )
}

export default App
