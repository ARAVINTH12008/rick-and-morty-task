import { TextField, MenuItem } from "@mui/material";
import { useDispatch } from "react-redux";
import {
  setStatusFilter,
  setNameFilter,
} from "../features/characters/charactersSlice";
import "./Filters.scss";

const Filters = () => {
  const dispatch = useDispatch();

  return (
    <div className="filters-wrapper">
      <TextField
        label="Search by Name"
        variant="outlined"
        className="custom-input"
        onChange={(e) => dispatch(setNameFilter(e.target.value))}
      />

      <TextField
        select
        label="Status"
        className="custom-input"
        defaultValue="all"
        onChange={(e) =>
          dispatch(
            setStatusFilter(e.target.value === "all" ? "" : e.target.value),
          )
        }
      >
        <MenuItem value="all">All</MenuItem>
        <MenuItem value="alive">Alive</MenuItem>
        <MenuItem value="dead">Dead</MenuItem>
      </TextField>
    </div>
  );
};

export default Filters;
