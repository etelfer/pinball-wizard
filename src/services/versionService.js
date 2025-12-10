export const getAllVersions = () => {
  return fetch(`http://localhost:8088/versions`).then((res) => res.json())
}