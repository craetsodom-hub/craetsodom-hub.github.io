// Public values only. Buy buttons stay hidden until both are filled in.
window.VPS = {
  onSale: false, // set true once extension 1.2.0 is live in the Chrome Web Store; until then only ?test shows the buy buttons
  clientToken: 'live_3e302984641c3ed4df76d4712dc', // Paddle → Developer tools → Authentication → client-side token (public by design)
  server: 'https://vp-sniper-license.pages.dev', // the license server address
  prices: {
    'starter-month': 'pri_01m9ansk2xjc2q3z11andqr7q2', 'starter-year': 'pri_01m9antcrknddkh46y4r81as0j',
    'pro-month': 'pri_01m9anqcyg88vxzkkc57h14w4x', 'pro-year': 'pri_01m9anrbcc7xe2yfh63y4nb8p0'
  }
};
