import axios from "axios";

const BASE_URL = "https://rickandmortyapi.com/api/character";

export const fetchCharactersAPI = async ({ page, status, name }) => {
  const response = await axios.get(BASE_URL, {
    params: {
      page,
      status: status || undefined,
      name: name || undefined,
    },
  });

  return response.data;
};
