import React, { useRef, FC, useEffect, useState } from "react";
import styles from "./Board.module.scss";
import BoardContext from "./BoardContext";
import Tetris from "./tetris/Tetris";
import StartingPage from "./startingPage/StartingPage";
import EndButton from "../endButton/EndButton";

export interface IBoardSize {
	height: number;
	y: number;
}

export const initialBoardSize = {
	height: 0,
	y: 0,
};

interface IProps {}

const Board: FC<IProps> = () => {
	const boardRef: any = useRef(null);
	const [boardSize, setBoardSize] = useState<IBoardSize>(initialBoardSize);

	useEffect(() => {
		const boardSize = boardRef.current.getBoundingClientRect();
		setBoardSize(boardSize);
	}, []);

	return (
		<BoardContext.Provider value={boardSize}>
			<div ref={boardRef} className={styles.board}>
				<StartingPage />
				<EndButton />
				<Tetris />
			</div>
		</BoardContext.Provider>
	);
};

export default Board;
