export const createScore = (score) => {
  return fetch("http://localhost:8088/scores", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ ...score, datePlayed: new Date().toISOString().split('T')[0] }),
  }).then((res) => res.json())
}

export const getScoresByUserId = (userId) => {
  return fetch(`http://localhost:8088/scores?userId=${userId}&_expand=machine&_expand=version`).then((res) =>
    res.json()
  )
}

export const getScoreById = (scoreId) => {
  return fetch(`http://localhost:8088/scores/${scoreId}`).then((res) => res.json())
}

export const deleteScore = (scoreId) => {
  return fetch(`http://localhost:8088/scores/${scoreId}`, {
    method: "DELETE",
  })
}

export const updateScore = (score) => {
    return fetch(`http://localhost:8088/scores/${score.id}`,{
    method: "PUT",
    headers: {
        "Content-Type": "application/json",
    },
    body: JSON.stringify(score),
    })
}