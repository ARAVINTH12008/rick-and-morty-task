import { Card, CardContent, CardMedia, Typography, Chip } from "@mui/material";
import "./Character.scss";

const Character = ({ character }) => {
  if (!character) return null;

  return (
    <Card className="character-card">
      <CardMedia
        component="img"
        image={character.image}
        alt={character.name}
        className="character-image"
      />

      <CardContent className="character-content">
        <Typography variant="h6" className="character-name">
          {character.name}
        </Typography>

        <Chip
          label={character.status}
          className={`status-chip ${character.status?.toLowerCase()}`}
        />
      </CardContent>
    </Card>
  );
};

export default Character;
