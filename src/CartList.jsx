// import { useEffect, useState } from "react";
// import { useDispatch, useSelector } from "react-redux"
// import { clearAllItems, removeItem } from "./redux/slice";
// import { useNavigate } from "react-router-dom";

// function CartList() {
//     const cartSelector = useSelector((state) => state.cart.items);
//     console.log(cartSelector);

//     const [cartItems, setCartItems] = useState(cartSelector)

//     useEffect(() => {
//         setCartItems(cartSelector)
//     }, [cartSelector])
//     const dispatch = useDispatch()
//     const navigate = useNavigate()
//     const manageQuantity = (id, q) => {
//         let quantity = parseInt(q) > 1 ? parseInt(q) : 1
//         const cartTempItems = cartSelector.map((item) => {
//             return item.id == id ?
//                 { ...item, quantity } : item

//         })
//         // console.log(cartTempItems[0]);
        
//         setCartItems(cartTempItems)
//         // console.log(id,q);
        
//     }


//     const handlePlaceOrder = () => {
//         localStorage.clear();
//         dispatch(clearAllItems())
//         alert("Order Placed")
//         navigate("/")
//     }

//     return <>
//         {/* <h1>Cart Item Listing</h1> */}
//         <div className="cart-container">
//             <div className="cart-header">
//                 <h1>Your Cart Items</h1>
//                 {/* <span>{cartSelector.length} items</span> */}
//                 <span>{cartItems.length} items</span>
//             </div>
//             {
//                 // cartSelector.length > 0 ? cartSelector.map((item) => (
//                 cartItems.length > 0 ? cartItems.map((item) => (
//                     <div key={item.id} className="cart-item">
//                         {/* hello */}
//                         <div className="item-info">
//                             <img src={item.thumbnail} />
//                             <div className="item-details">
//                                 <h4>{item.title}</h4>
//                                 <p>{item.brand}</p>
//                             </div>
//                         </div>
//                         <div className="item-actions">
//                             {/* <span className="price">{item.price}</span>
//                             <button onClick={() => dispatch(removeItem(item))} className="remove-button ">Remove</button> */}
//                             <div style={{display:"flex"}}>
//                                 <input onChange={(e)=>manageQuantity(item.id,e.target.value)} value={item.quantity?item.quantity:1} style={{margin:'15px'}} type="number" placeholder="Enter Quantity " />
//                                 <div>
//                                     <span className="price">
//                                         $ {(item.quantity? item.price * item.quantity:item.price).toFixed(2)}
//                                         </span>
//                                     <button onClick={() => dispatch(removeItem(item))} className="remove-button ">Remove</button>
//                                 </div>
//                             </div>
//                         </div>
//                     </div>

//                 ))
//                     : null
//             }
//             <div className="cart-footer">
//                 {/* Total :{cartSelector.reduce((sum, item) => sum + item.price, 0)} */}
//                 Total : $ {(cartItems.reduce((sum, item) =>item.quantity? sum + item.price*item.quantity:sum + item.price, 0)).toFixed(2)}
//             </div>
//             <button onClick={handlePlaceOrder} className="add-to-cart">Place Order</button>
//         </div>
//     </>
// }
// export default CartList




// chatgpt code corrected is below of above , to work for changing quantities of all products correctly so that not the previous product's quantitity goes
// back to 1 again 
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux"
import { clearAllItems, removeItem } from "./redux/slice";
import { useNavigate } from "react-router-dom";

function CartList() {

    const cartSelector = useSelector((state) => state.cart.items);

    const [cartItems, setCartItems] = useState([]);

    useEffect(() => {
        // Copy items & ensure quantity always exists
        const updated = cartSelector.map(item => ({
            ...item,
            quantity: item.quantity ? item.quantity : 1
        }));
        setCartItems(updated);
    }, [cartSelector]);

    const dispatch = useDispatch()
    const navigate = useNavigate()

    const manageQuantity = (id, value) => {
        const quantity = Math.max(1, parseInt(value) || 1);

        const updatedItems = cartItems.map(item =>
            item.id === id ? { ...item, quantity } : item
        );

        setCartItems(updatedItems);
    };

    const handlePlaceOrder = () => {
        localStorage.clear();
        dispatch(clearAllItems())
        alert("Order Placed")
        navigate("/")
    }

    return (
        <div className="cart-container">
            <div className="cart-header">
                <h1>Your Cart Items</h1>
                <span>{cartItems.length} items</span>
            </div>

            {cartItems.map(item => (
                <div key={item.id} className="cart-item">

                    <div className="item-info">
                        <img src={item.thumbnail} />
                        <div className="item-details">
                            <h4>{item.title}</h4>
                            <p>{item.brand}</p>
                        </div>
                    </div>

                    <div className="item-actions">
                        <div style={{ display: "flex" }}>
                            
                            <input
                                type="number"
                                value={item.quantity}
                                onChange={(e) => manageQuantity(item.id, e.target.value)}
                                style={{ margin: '15px' }}
                            />

                            <div>
                                <span className="price">
                                    $ {(item.price * item.quantity).toFixed(2)}
                                </span>

                                <button
                                    onClick={() => dispatch(removeItem(item))}
                                    className="remove-button"
                                >
                                    Remove
                                </button>
                            </div>
                        </div>
                    </div>

                </div>
            ))}

            <div className="cart-footer">
                Total: $
                {cartItems
                    .reduce((sum, item) => sum + item.price * item.quantity, 0)
                    .toFixed(2)}
            </div>

            <button onClick={handlePlaceOrder} className="add-to-cart">
                Place Order
            </button>
        </div>
    );
}

export default CartList;
