import { useDispatch, useSelector } from 'react-redux'
import './App.css'
import Counter from './components/counter'

function App() {
  const count = useSelector((state) => state.count)
  const dispatch = useDispatch()

  const handleClick = (e) => {
    e.preventDefault()
    dispatch({ type: "increment" })
  }


  return (
    <>
      <Counter />
      {count}
      <button onClick={(e) => { handleClick(e) }}>Increase</button>

    </>
  )
}

export default App
