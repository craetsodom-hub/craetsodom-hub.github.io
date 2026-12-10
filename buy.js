(() => {
  const { clientToken, server, prices } = window.VPS;
  if (!clientToken || !server || !window.Paddle) return;
  const query = new URLSearchParams(location.search);
  if (!window.VPS.onSale && !query.has('test') && !query.has('_ptxn')) return; // _ptxn: a Paddle payment link, e.g. to update a card
  window.Paddle.Initialize({ token: clientToken, eventCallback: event => {
    const id = event.name === 'checkout.completed' && event.data?.transaction_id;
    if (id) location.href = 'thanks.html?_ptxn=' + encodeURIComponent(id);
  } });
  for (const button of document.querySelectorAll('[data-price]')) {
    button.hidden = false;
    button.addEventListener('click', () => window.Paddle.Checkout.open({ items: [{ priceId: prices[button.dataset.price], quantity: 1 }] }));
  }
  document.getElementById('notOnSale')?.remove();
  // Arriving from a buy button in the extension: go straight to the payment form.
  const chosen = prices[query.get('plan')];
  if (chosen) window.Paddle.Checkout.open({ items: [{ priceId: chosen, quantity: 1 }] });
})();
