import { createSlice, PayloadAction, createSelector } from "@reduxjs/toolkit";

export interface IBoardSize {
	height: number;
	y: number;
}

export const initialState: IBoardSize = {
	height: 0,
	y: 0,
};

const boardSlice = createSlice({
	name: "board",
	initialState,
	reducers: {
		setBoardSize: (state: IBoardSize, action: PayloadAction<IBoardSize>) => {
			state.height = action.payload.height;
			state.y = action.payload.y;
		},
	},
});

export const { setBoardSize } = boardSlice.actions;

export const getBoardHeight = (state: IBoardSize) => state.height;
export const getBoardY = (state: IBoardSize) => state.y;
export const getBoardSize = createSelector(
	getBoardHeight,
	getBoardY,
	(height, y) => ({ height, y })
);

export default boardSlice.reducer;
