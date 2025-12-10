fetch("https://json.astrologyapi.com/v1/birth_details",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-api-key": "ShULLx2Ubc5bnucmNQuZx1Oql4XTurOJ9JJoVZQZ"
            },
            body: JSON.stringify({
                "year": 2022,
                "month": 8,
                "date": 11,
                "hours": 6,
                "minutes": 0,
                "seconds": 0,
                "latitude": 17.38333,
                "longitude": 78.4666,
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