// backend/test.js
const testEndpoint = async () => {
  try {
    const res = await fetch("http://127.0.0.1:5000/api/reflect", {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        journalText: 'Today was overwhelming, I had so many tasks and felt completely drained.'
      })
    });

    const data = await res.json();
    console.log('\n--- Gemini API Response ---');
    console.log(data);
  } catch (err) {
    console.error('Fetch error:', err.message);
  }
};

testEndpoint();