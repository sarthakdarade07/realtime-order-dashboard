const API_URL = 'http://localhost:5000/api/orders';

export const fetchOrdersApi = async () => {
  const response = await fetch(API_URL);
  if (!response.ok) throw new Error('Failed to fetch orders');
  return response.json();
};

export const createOrderApi = async (orderData) => {
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ ...orderData, status: 'pending' }),
  });
  if (!response.ok) throw new Error('Failed to create order');
  return response.json();
};

export const updateOrderStatusApi = async (id, newStatus) => {
  const response = await fetch(`${API_URL}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ status: newStatus }),
  });
  if (!response.ok) throw new Error('Failed to update order');
  return response.json();
};

export const deleteOrderApi = async (id) => {
  const response = await fetch(`${API_URL}/${id}`, {
    method: 'DELETE',
  });
  if (!response.ok) throw new Error('Failed to delete order');
  return response.json();
};
