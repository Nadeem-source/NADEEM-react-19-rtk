import { useDispatch } from 'react-redux'
import './App.css'
import Header from './Header'
import Product from './Product'
import { clearAllItems } from './redux/slice';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import CartList from './CartList';
function App() {
  const dispatch = useDispatch();

  return (
    <>
      <BrowserRouter>
        <Header />
        <br />
        {/* <h1>React Redux toolkit tutorials
      <br />
      <button onClick={()=>dispatch(clearAllItems())} className='clear-cart'>Clear Cart</button></h1> */}

        <Routes>
          <Route path="/" element={<Product />}></Route>
          <Route path="/cart" element={<CartList />}></Route>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
