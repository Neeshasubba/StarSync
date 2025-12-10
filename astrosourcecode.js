document.getElementById('BirthChart-form').addEventListener('submit', async function (event) {
    event.preventDefault();
fetch("https://json.freeastrologyapi.com/planets",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": "ShULLx2Ubc5bnucmNQuZx1Oql4XTurOJ9JJoVZQZ"
        },
        body: JSON.stringify({
            "year": 2003,
            "month": 4,
            "date": 5,
            "hours": 12,
            "minutes": 0,
            "seconds": 0,
            "latitude": 27.0416,
            "longitude": 88.2664,
            "timezone": 5.5,
            "settings": {
                "observation_point": "topocentric",
                "ayanamsha": "lahiri"
            }
            })
        })
        .then(response => response.json())
        .then(data => console.log(data))
        .catch(error => console.log("error", error)
    )
});