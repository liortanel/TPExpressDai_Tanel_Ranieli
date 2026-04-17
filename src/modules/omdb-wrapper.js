import axios from "axios";

const API_KEY = "57d564f6";
const BASE_URL = "http://www.omdbapi.com/";

async function OMDBSearchByPage(search, page = 1) {
  const url = `${BASE_URL}?apikey=${API_KEY}&s=${search}&page=${page}`;

  const response = await axios.get(url);
  const data = response.data;

  if (data.Response === "False") {
    return {
      respuesta: false,
      cantidadTotal: 0,
      datos: []
    };
  }

  return {
    respuesta: true,
    cantidadTotal: data.Search.length,
    datos: data.Search
  };
}

async function OMDBSearchComplete(search) {
  let page = 1;
  let allMovies = [];

  while (true) {
    const result = await OMDBSearchByPage(search, page);

    if (!result.respuesta || result.datos.length === 0) break;

    allMovies = allMovies.concat(result.datos);
    page++;
  }

  return {
    respuesta: allMovies.length > 0,
    cantidadTotal: allMovies.length,
    datos: allMovies
  };
}

async function OMDBGetByImdbID(imdbID) {
  const url = `${BASE_URL}?apikey=${API_KEY}&i=${imdbID}`;

  const response = await axios.get(url);
  const data = response.data;

  if (data.Response === "False") {
    return {
      respuesta: false,
      cantidadTotal: 0,
      datos: {}
    };
  }

  return {
    respuesta: true,
    cantidadTotal: 1,
    datos: data
  };
}

export { OMDBSearchByPage, OMDBSearchComplete, OMDBGetByImdbID };