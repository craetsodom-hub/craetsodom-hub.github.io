(() => {
  const { clientToken, server, prices } = window.VPS;
  if (!clientToken || !server || !window.Paddle) return;
  if (!window.VPS.onSale && !new URLSearchParams(location.search).has('test')) return;
  window.Paddle.Initialize({ token: clientToken, eventCallback: event => {
    const id = event.name === 'checkout.completed' && event.data?.transaction_id;
    if (id) location.href = 'thanks.html?_ptxn=' + encodeURIComponent(id);
  } });
  for (const button of document.querySelectorAll('[data-price]')) {
    button.hidden = false;
    button.addEventListener('click', () => window.Paddle.Checkout.open({ items: [{ priceId: prices[button.dataset.price], quantity: 1 }] }));
  }
  document.getElementById('notOnSale')?.remove();
})();
