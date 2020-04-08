import React, { useRef, FC, useEffect } from "react";
import styles from "./Board.module.scss";
import Tetris from "./tetris/Tetris";
import StartingPage from "./startingPage/StartingPage";
import EndButton from "../endButton/EndButton";
import { setBoardSize } from "./boardSlice";
import { useDispatch } from "react-redux";

interface IProps {}

const Board: FC<IProps> = () => {
	const boardRef: any = useRef(null);
	const dispatch = useDispatch();

	useEffect(() => {
		const { height, y } = boardRef.current.getBoundingClientRect();
		dispatch(setBoardSize({ height, y }));
	}, [dispatch, boardRef]);

	return (
		<div ref={boardRef} className={styles.board}>
			<StartingPage />
			<EndButton />
			<Tetris />
		</div>
	);
};

export default Board;
