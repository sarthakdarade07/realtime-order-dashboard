import React, { useState, useEffect } from 'react';
import { fetchOrdersApi, createOrderApi, updateOrderStatusApi, deleteOrderApi } from './services/api';
import Toast from './components/Toast';
import OrderForm from './components/OrderForm';
import OrderTable from './components/OrderTable';

function App() {
  const [orders, setOrders] = useState([]);
  const [connectionStatus, setConnectionStatus] = useState('Connecting...');
  const [notification, setNotification] = useState(null);

  const loadOrders = async () => {
    try {
      const data = await fetchOrdersApi();
      setOrders(data);
    } catch (error) {
      console.error(error);
    }
  };

  const handleCreateOrder = async (orderData) => {
    try {
      await createOrderApi(orderData);
    } catch (error) {
      console.error(error);
    }
  };

  const handleUpdateStatus = async (id, newStatus) => {
    try {
      await updateOrderStatusApi(id, newStatus);
    } catch (error) {
      console.error(error);
    }
  };

  const handleDeleteOrder = async (id) => {
    if (!window.confirm('Are you sure you want to delete this order?')) return;
    try {
      await deleteOrderApi(id);
    } catch (error) {
      console.error(error);
    }
  };

  const showNotification = (message) => {
    setNotification(message);
    setTimeout(() => setNotification(null), 3000);
  };

  useEffect(() => {
    loadOrders();

    const sse = new EventSource('http://localhost:5000/api/orders/stream');

    sse.onopen = () => setConnectionStatus('Connected to live updates');

    sse.onmessage = (e) => {
      const event = JSON.parse(e.data);
      showNotification(`Order #${event.id}: ${event.details}`);
      loadOrders();
    };

    sse.onerror = () => {
      setConnectionStatus('Disconnected. Trying to reconnect...');
      sse.close();
    };

    return () => sse.close();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      
      <Toast message={notification} />

      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight sm:text-5xl mb-4">
            Order Management
          </h1>
          <p className="text-lg text-gray-500">
            Real-time database updates via Application-Level Event Bus (SSE).
          </p>
          <div className="mt-4 flex items-center justify-center space-x-2">
            <span className={`relative flex h-3 w-3`}>
              {connectionStatus === 'Connected to live updates' && (
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              )}
              <span className={`relative inline-flex rounded-full h-3 w-3 ${connectionStatus === 'Connected to live updates' ? 'bg-green-500' : 'bg-red-500'}`}></span>
            </span>
            <span className="text-sm font-medium text-gray-600">{connectionStatus}</span>
          </div>
        </div>

        <OrderForm onSubmit={handleCreateOrder} />
        
        <OrderTable 
          orders={orders} 
          onUpdateStatus={handleUpdateStatus} 
          onDelete={handleDeleteOrder} 
        />
        
      </div>
    </div>
  );
}

export default App;
