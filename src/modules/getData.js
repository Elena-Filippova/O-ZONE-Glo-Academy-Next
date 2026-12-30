const getData = (str) => {
  return fetch(
    'https://ozon-test-8095e-default-rtdb.firebaseio.com/goods.json'
    )
    .then(response => response.json())
}

export default getData