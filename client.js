fetch('http://localhost:3000/animales')
  .then(res => res.json())
  .then(animales => {
    animales.forEach(nombre => console.log(nombre));
  })
  .catch(err => console.error(err));