export const getAllMachines = () => {
  return fetch(`http://localhost:8088/machines`).then((res) => res.json())
}