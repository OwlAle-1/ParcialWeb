const obtenerValorInput = () => {
    let inputTexto = document.getElementById('inputpokemon');
    let valor = inputTexto.value
    peticionApi(valor)
    console.log(valor)
}

const peticionApi = (nnombre) => {
    const baseurl = 'https://pokeapi.co/api/v2/';
    const endpoint = `pokemon/${nnombre}`;
    const url = `${baseurl}${endpoint}`;

    fetch(url).then(response => {
        if (!response.ok) {
            throw new Error("Pokemon no encontrado");
            }
        return response.json();
    }).then(datos => {
            console.log(datos);
            printData(datos);
            PrintImage(datos)
    }).catch((err) => {
        console.log(err);
        document.getElementById('showinfo').innerHTML = `<p>${err}</p>`;
    });

    const printData = (datos) => {
        let respuest = document.getElementById('showinfo')
        respuest.innerHTML = `
            <h1><h2>${datos.name}  #${datos.id}</h2></h1> 
            <p> Tipo: ${datos.types[0].type.name }</p>
            <p> Altura: ${datos.height} cm </p>
            <p> Peso: ${datos.weight} kg </p>
            <p><b> Habilidades: ${datos.abilities[0].ability.name}, </b<> ${datos.abilities[1].ability.name} </p>
            <h3> STATS: </h3>
            <p><b> ${datos.stats[0].stat.name}: </b<> ${datos.stats[0].base_stat} </p>
            <p><b>${datos.stats[1].stat.name}: </b<> ${datos.stats[1].base_stat} </p>
            <p><b>${datos.stats[2].stat.name}: </b<> ${datos.stats[2].base_stat} </p>
            <p><b>${datos.stats[3].stat.name}: </b<> ${datos.stats[3].base_stat} </p>
            <p><b>${datos.stats[4].stat.name}: </b<> ${datos.stats[4].base_stat} </p>
            <p><b>${datos.stats[5].stat.name}: </b<> ${datos.stats[5].base_stat} </p>
        `
    }
        const PrintImage = (datos) => {
        let respuest = document.getElementById('showphoto')
        respuest.innerHTML = `
            <img src="${datos.sprites.other['official-artwork'].front_default}" 
            style="width: 250px; height: 250px; object-fit: contain; margin:30px;">
        `
    }

}
