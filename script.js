(function () {
  const example = document.getElementById('example')
  const cw1 = document.getElementById('cw1')
  const cw2 = document.getElementById('cw2')
  const cw3 = document.getElementById('cw3')
  const answer = document.getElementById('answer')

  example.addEventListener("click", function () {
    fetch('https://my-json-server.typicode.com/lukasz04prz/2_3/posts')
      .then(response => response.json())
      .then(array => {
        console.log(array)
        answer.innerHTML = JSON.stringify(array);
      })
  })

  cw1.addEventListener("click", function () {
    //TODO
  })

  cw2.addEventListener("click", function () {
    //TODO
  })

  cw3.addEventListener("click", function () {
    fetch('https://my-json-server.typicode.com/lukasz04prz/2_3/posts')
    .then(response => response.json())
    .then(array => {
      console.log(array)
      answer.innerHTML += JSON.stringify(array);
    })
    fetch('https://my-json-server.typicode.com/lukasz04prz/2_3/comments')
    .then(response => response.json())
    .then(array => {
      console.log(array)
      answer.innerHTML += JSON.stringify(array);
    })
  })

})();
