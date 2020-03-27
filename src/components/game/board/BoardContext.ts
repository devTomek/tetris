import { Context, createContext } from "react";
import { IBoardSize } from "./Board";

const BoardContext: Context<IBoardSize> = createContext({
	height: 0,
	y: 0
});

export default BoardContext;
