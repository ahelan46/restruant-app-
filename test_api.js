async function run() {
  try {
    const res = await fetch('http://127.0.0.1:8000/api/inventory/purchase-orders/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        inventory_item: 1, // Assumes item ID 1 exists
        quantity: 10,
        total_amount: 1500.00,
        status: 'Pending'
      })
    });
    const data = await res.json();
    console.log("PO OK", res.status, data);
  } catch (err) {
    console.log("PO ERROR", err);
  }
}

run();

run();
