import React, { FC, useContext, useEffect, useState } from "react";
import Button from "../../../../button/Button";
import BoardContext from "../../BoardContext";
import { initialBoardSize, IBoardSize } from "../../Board";

export interface IStartButton {
	started: boolean;
}

interface IProps {}

const StartButton: FC<IProps> = () => {
	const { height, y } = useContext(BoardContext);
	const [boardSize, setBoardSize] = useState<IBoardSize>(initialBoardSize);

	useEffect(() => {
		setBoardSize({ height, y });
	}, [height, y]);

	const play = () => {
		const { height, y } = boardSize;
		const halfBoardHeight = Math.floor(height / 2 + Math.abs(y * 2));

		setTimeout(() => {
			window.scrollTo({ top: halfBoardHeight, behavior: "smooth" });
		}, 100);
	};

	return <Button data-testid="start-button" text="Play" onClick={play} />;
};

export default StartButton;
