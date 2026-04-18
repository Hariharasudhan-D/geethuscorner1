import "./styles/App.css"
import{products} from "./data/products.js"
import { useState } from "react";
function App() {
  const[cart,setitem]= useState([]);               //for add items in cart very important
  const additem=(item)=>{setitem([...cart,item])}


  const[showcart,setshowcart]=useState(false);    //for open and close cart
  



  const removeItem = (index) => {    //for delete each item
  const newCart = [...cart];   
  newCart.splice(index, 1);    
  setitem(newCart);            
    };




const total = cart.reduce((sum, item) => sum + item.price, 0);   //for total calculating




const placeorder=()=>{
  let message="Hello geethus corner I want to order cake:%0A%0A"
  cart.forEach((item)=>{
    message += item.name + "- ₹"+item.price+"%0A";
  });
  message += "Total = ₹"+total;

  const phone ="916369512910";
  window.open("https://wa.me/"+phone+"?text="+message)
}




  return (
    
    <div>
      <div className="navbar">
        
      <h1>Geethus corner</h1>
      
      <div className="top-actions">
  
  <div className="social">
    
    <a 
      href="https://www.instagram.com/geethus_corner/?hl=en" 
      target="_blank" 
      rel="noreferrer"
      className="insta-btn"
    >
      Instagram
    </a>
  </div>
</div>
<h2>Customized Cake Available</h2>
       
  <div className="cart-btn" onClick={()=>setshowcart(true)}>
    🛒 Open Cart ({cart.length})
  </div>

  
       
  </div>
      <div className="products">
        
    {products.map((item, index) => (        //Adding cake details in carddd
        <div className="card" key={index} >
          <img src={item.image} alt={item.name} />
          <h3>{item.name}</h3>
          <p>{item.desc}</p>
          <p>₹{item.price}</p>
          <button className="addtocart" onClick={()=>additem(item)}>Add to cart</button>
        </div>
        
      ))}</div>
      {showcart && (      //if we open the cart this will appear
        <div className="cart">

          <h3>Your cart</h3>


          {cart.map((item,index)=>(      //displaying cake details
            <div className="cart-item" key={index}>
              {item.name}-₹{item.price}
               <button className="remove-btn" onClick={() => removeItem(index)}>X</button>
            </div>
            
          ))}<p className="cart-total">Total: ₹{total}</p>

      <button className="closebutton" onClick={()=>setshowcart(false)}>close</button>
      <button className="order-btn" onClick={placeorder}>Place Order</button>
           
          </div>
      )}

    </div>
  );

}

export default App;