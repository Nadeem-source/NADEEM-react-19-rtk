import { useDispatch, useSelector } from "react-redux";
import AddToCart from "./AddToCart";
// import { addItem, removeItem } from "./redux/slice";
import { addItem,removeItem} from "./redux/slice";
import { useEffect } from "react";
import { fetchProducts } from './redux/productSlice'

const Product = () => {
    const dispatch = useDispatch();
    useEffect(() => {
        dispatch(fetchProducts())
    }, [])
    const productSelector = useSelector((state) => state.products.items)
    console.log(productSelector);

    const cartSelector=useSelector((state)=>state.cart.items);
    console.log(cartSelector.length);

    return (
        <div className="grid">
            {
               productSelector.length && productSelector.map((item) => {
                return (
                    <div key={item.id} className="card">
                     <img src={item.thumbnail} />
                     <div className="content">
                        <div className="title">{item.title}</div>
                        <div className="brand">{item.brand}</div>
                        <div className="price">{item.price}</div>
                        <div className="rating">{item.rating}</div>
                       
                       
                        {
                            cartSelector.find((cartItem) => cartItem.id === item.id)  ? 
                           <button onClick={()=>dispatch(removeItem(item))} className="remove-button ">Remove From Cart</button>

                           :

                           <button onClick={()=>dispatch(addItem(item))} className="add-to-cart">Add To Cart</button>

                            

                        }

                        
                        {/* <button onClick={()=>dispatch(addItem(item))} className="add-to-cart">Add To Cart</button> */}
                        
                     </div>
                    </div>
                ) })
            }
            {/* <div className="product-image">
        <img src="https://m.media-amazon.com/images/I/61Mk3YqYHpL._AC_SL1500_.jpg" alt="Product Image" />
    </div>

    <div className="product-info">
        <h2 className="product-title">Mouse</h2><br />
        <p className="product-price">$49.99</p><br />

        <p className="product-description">
            This is a short description of the product. It highlights the key features 
            and gives customers a reason to buy.
            This is a short description of the product. It highlights the key features 
            and gives customers a reason to buy.
            This is a short description of the product. It highlights the key features 
            and gives customers a reason to buy.
            
        </p>
        <br /><br /> */}

            {/* <button onClick={()=>console.log("click")} className="add-to-cart">Add to Cart</button> */}
            {/* <button onClick={()=>dispatch(addItem(1))} className="add-to-cart">Add to Cart</button>
            <button onClick={()=>dispatch(removeItem(1))} className="remove-button">Remove From Cart</button>

    </div> */}
        </div>

    )
}
export default Product