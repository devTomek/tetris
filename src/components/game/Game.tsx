import React from "react";
import styles from "./Game.module.scss";
import Board from "./board/Board";

interface IProps {}

const Game: React.FC<IProps> = () => {
	return (
		<div className={styles.game}>
			<Board />
		</div>
	);
};

export default Game;
