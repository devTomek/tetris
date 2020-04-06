import { combineReducers } from "@reduxjs/toolkit";
import boardReducer from "./components/game/board/boardSlice";

export const rootReducer = combineReducers({
	board: boardReducer,
});
