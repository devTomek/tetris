import React from "react";
import styles from "./Board.module.scss";
import HeroText from "./heroText/HeroText";
import StartButton from "./startButton/StartButton";

interface IProps {}

const Board: React.FC<IProps> = () => {
	return (
		<div className={styles.board}>
			<HeroText />
			<StartButton />
		</div>
	);
};

export default Board;
