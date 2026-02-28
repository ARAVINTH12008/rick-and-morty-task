import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchCharacters } from "../features/characters/charactersSlice";
import Filters from "../components/Filters";
import CharacterList from "../components/CharacterList";
import PaginationControl from "../components/PaginationControl";
import { Container, Typography } from "@mui/material";

const Home = () => {
  const dispatch = useDispatch();

  const { page, statusFilter, nameFilter } = useSelector(
    (state) => state.characters,
  );

  useEffect(() => {
    dispatch(
      fetchCharacters({
        page,
        status: statusFilter,
        name: nameFilter,
      }),
    );
  }, [dispatch, page, statusFilter, nameFilter]);

  return (
    <Container maxWidth="lg">
      <Typography variant="h4" sx={{ mb: 3 }}>
        Rick & Morty Characters
      </Typography>

      <Filters />
      <CharacterList />
      <PaginationControl />
    </Container>
  );
};

export default Home;
