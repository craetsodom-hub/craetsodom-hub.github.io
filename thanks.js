(async () => {
  const { server } = window.VPS;
  const status = document.getElementById('status'), key = document.getElementById('key'), copy = document.getElementById('copy');
  const txn = new URLSearchParams(location.search).get('_ptxn');
  if (!server || !txn) { status.textContent = 'No purchase found on this page. Open the link you got right after paying, or contact us.'; return; }
  for (let attempt = 0; attempt < 40; attempt++) {
    try {
      const response = await fetch(server + '/key?txn=' + encodeURIComponent(txn));
      if (response.status === 200) {
        const data = await response.json();
        status.textContent = 'Your license key. Save it now:';
        key.textContent = data.key; key.hidden = false; copy.hidden = false;
        copy.addEventListener('click', async () => { await navigator.clipboard.writeText(data.key); copy.textContent = 'Copied'; });
        return;
      }
      if (response.status === 404) break;
    } catch {}
    await new Promise(resolve => setTimeout(resolve, 3000));
  }
  status.textContent = 'We could not show your key. Reload this page in a minute, or contact us with your receipt.';
})();
