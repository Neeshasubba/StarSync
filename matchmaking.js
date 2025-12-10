const response = await fetch(
  "https://json.freeastrologyapi.com/match-making/ashtakoot-score",
  {
    headers: {
      "Content-Type": "application/json",
      "x-api-key": "ShULLx2Ubc5bnucmNQuZx1Oql4XTurOJ9JJoVZQZ",
    },
    method: "POST",
    body: JSON.stringify({
        "female": {
          "year": 1995,
          "month": 7,
          "date": 13,
          "hours": 11,
          "minutes": 15,
          "seconds": 0,
          "latitude": 26.7271,
            "longitude": 88.3953,
          "timezone": 5.5
        },
        "male": {
          "year": 1994,
          "month": 10,
          "date": 20,
          "hours": 9,
          "minutes": 16,
          "seconds": 0,
          "latitude": 26.3452,
            "longitude": 89.4482,
          "timezone": 5.5
        },
        "config": {
          "observation_point": "topocentric",
          "language": "en",
          "ayanamsha": "lahiri"
        }
      })
  }
);
const data = await response.json()
console.log(JSON.stringify(data,null,2))
