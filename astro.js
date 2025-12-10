fetch("https://json.freeastrologyapi.com/horoscope-chart-svg-code",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": "ShULLx2Ubc5bnucmNQuZx1Oql4XTurOJ9JJoVZQZ"
        },
        body: JSON.stringify({
            "year": 1995,
            "month": 12,
            "date": 28,
            "hours": 5,
            "minutes": 45,
            "seconds": 0,
            "latitude": 25.5941,
            "longitude": 85.1376,
            "timezone": 5.5,
            "settings": {
                "observation_point": "geocentric",
                "ayanamsha": "lahiri"
            }
            })
        })
        .then(response => response.json())
        .then(data => console.log(data))
        .catch(error => console.log("error", error)
        
    )
    