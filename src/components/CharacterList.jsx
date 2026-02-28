import { Grid } from "@mui/material";
import { useSelector } from "react-redux";
import Character from "./Character";

const CharacterList = () => {
  const { list } = useSelector((state) => state.characters);

  return (
    <Grid container spacing={3} alignItems={"center"} justifyContent={"center"}>
      {list?.map((char) => (
        <Grid
          item
          key={char.id}
          xs={12}
          sm={6}
          md={4}
          lg={3}
          sx={{ display: "flex" }}
        >
          <Character character={char} />
        </Grid>
      ))}
    </Grid>
  );
};

export default CharacterList;
