import React, { useEffect, useState } from 'react';

function getOrder() {
  const order = localStorage.getItem('recipeAppOrder');
  return order ? JSON.parse(order) : [];
}

function saveOrder(order) {
  localStorage.setItem('recipeAppOrder', JSON.stringify(order));
}

const Order = () => {
  const [order, setOrder] = useState([]);

  useEffect(() => {
    setOrder(getOrder());
  }, []);

  const removeOrderItem = (index) => {
    const newOrder = [...order];
    newOrder.splice(index, 1);
    setOrder(newOrder);
    saveOrder(newOrder);
  };

  const clearOrder = () => {
    setOrder([]);
    saveOrder([]);
  };

  const placeOrder = () => {
    alert('Your order has been placed successfully!');
    clearOrder();
  };

  const totalPrice = order.reduce((sum, item) => sum + item.price * item.quantity, 0);

  if (order.length === 0) {
    return (
      <div>
        <h1>Your Order</h1>
        <p style={{textAlign: 'center', marginTop: '2rem', color: '#999'}}>Your order is empty</p>
      </div>
    );
  }

  return (
    <div>
      <h1>Your Order</h1>
      <ul className="order-list">
        {order.map((item, index) => (
          <li key={index}>
            <span>{item.name}</span>
            <span>{item.quantity} × ${item.price.toFixed(2)}</span>
            <button className="btn btn-clear" style={{marginLeft: '10px'}} onClick={() => removeOrderItem(index)}>Remove</button>
          </li>
        ))}
      </ul>
      <div className="order-summary" style={{display: 'flex', alignItems: 'center', marginTop: '1rem'}}>
        <strong>Total: ${totalPrice.toFixed(2)}</strong>
        <button id="place-order-btn" className="btn" style={{marginLeft: '1rem'}} onClick={placeOrder}>Place Order</button>
        <button id="clear-order-btn" className="btn btn-clear" style={{marginLeft: '1rem'}} onClick={clearOrder}>Clear Order</button>
      </div>
    </div>
  );
};

export default Order;
