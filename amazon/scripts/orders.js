const orders = JSON.parse(localStorage.getItem('amazon-orders')) || [];

export function addOrder(order) {
  orders.unshift(order);
  saveOrders();
};

function saveOrders() {
  localStorage.setItem('amazon-orders', JSON.stringify(orders));
}