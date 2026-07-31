fetch('https://pokeapi.co/api/v2/pokemon/ditto')
    .then((response) => { return response.json() })
    .then((data) => { return fetch(data['ab7ilities'][0]['ability']['url']) })
    .then((response) => { return response.json() })
    .then((data) => console.log(data['effect_entries'].find((o) => o.language.name == 'en')['effect']))
    .catch(error => { console.log("!" + error); })


