import { Pagination } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { setPage } from "../features/characters/charactersSlice";
import "./PaginationControl.scss";

const PaginationControl = () => {
  const dispatch = useDispatch();
  const { page, totalPages } = useSelector((state) => state.characters);

  return (
    <div className="pagination-wrapper">
      <Pagination
        count={totalPages}
        page={page}
        color="primary"
        onChange={(e, value) => dispatch(setPage(value))}
      />
    </div>
  );
};

export default PaginationControl;
