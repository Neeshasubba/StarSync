// script.js
document.getElementById('locationForm').addEventListener('submit', async function (event) {
    event.preventDefault();
  
    const place = document.getElementById('place').value;
    const apiKey = '1a29e180430548588cf590e40ea2caa9'; 
    const url = `https://api.opencagedata.com/geocode/v1/json?q=${encodeURIComponent(place)}&key=${apiKey}`;
  
    try {
      const response = await fetch(url);
      const data = await response.json();
  
      if (data.results && data.results.length > 0) {
        const { lat, lng } = data.results[0].geometry;
        document.getElementById('result').textContent = `Latitude: ${lat}, Longitude: ${lng}`;
      } else {
        document.getElementById('result').textContent = 'No coordinates found for the given place.';
      }
    } catch (error) {
      document.getElementById('result').textContent = 'Error fetching data. Please try again.';
      console.error(error);
    }
  });
  