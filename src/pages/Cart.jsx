import { useCart } from "../context/CartContext";

function Cart() {
  const { cart, removeFromCart } = useCart();
  const total = cart.reduce((sum, i) => sum + i.price * i.qty, 0);

  return (
    <div className="container my-5">
      <h2>Your Cart</h2>
      {cart.length === 0 ? <p>Your cart is empty.</p> : (
        <>
          {cart.map(i => (
            <div key={i.id} className="d-flex align-items-center border-bottom py-3 gap-3">
              <img src={i.image} alt={i.title} style={{width:"60px", objectFit:"contain"}} />
              <div className="flex-grow-1">
                <p className="mb-0">{i.title.substring(0,50)}...</p>
                <small>${i.price} x {i.qty}</small>
              </div>
              <button className="btn btn-danger btn-sm" onClick={() => removeFromCart(i.id)}>Remove</button>
            </div>
          ))}
          <h4 className="mt-4">Total: ${total.toFixed(2)}</h4>
        </>
      )}
    </div>
  );
}
export default Cart;