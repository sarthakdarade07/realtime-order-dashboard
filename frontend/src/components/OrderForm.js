import React, { useState } from 'react';

const OrderForm = ({ onSubmit }) => {
  const [newOrder, setNewOrder] = useState({ customer_name: '', product_name: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!newOrder.customer_name || !newOrder.product_name) return;
    
    setIsSubmitting(true);
    await onSubmit(newOrder);
    setNewOrder({ customer_name: '', product_name: '' });
    setIsSubmitting(false);
  };

  return (
    <div className="bg-white shadow-md rounded-2xl p-6 mb-8 border border-gray-100">
      <h2 className="text-xl font-bold mb-4 text-gray-800">Add New Order</h2>
      <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4">
        <input 
          type="text" 
          placeholder="Customer Name" 
          className="flex-1 rounded-lg border-gray-300 border p-3 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
          value={newOrder.customer_name}
          onChange={(e) => setNewOrder({...newOrder, customer_name: e.target.value})}
          required
        />
        <input 
          type="text" 
          placeholder="Product Name" 
          className="flex-1 rounded-lg border-gray-300 border p-3 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
          value={newOrder.product_name}
          onChange={(e) => setNewOrder({...newOrder, product_name: e.target.value})}
          required
        />
        <button 
          type="submit" 
          disabled={isSubmitting}
          className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg transition-colors shadow-lg disabled:opacity-50"
        >
          Add Order
        </button>
      </form>
    </div>
  );
};

export default OrderForm;
