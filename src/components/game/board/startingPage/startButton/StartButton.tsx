import React, { FC, useEffect, useState } from "react";
import Button from "../../../../button/Button";
import { useSelector } from "react-redux";
import { getBoardSize, IBoardSize, initialState } from "../../boardSlice";

export interface IStartButton {
	started: boolean;
}

interface IProps {}

const StartButton: FC<IProps> = () => {
	const { height, y } = useSelector(getBoardSize);
	const [boardSize, setBoardSize] = useState<IBoardSize>(initialState);

	useEffect(() => {
		setBoardSize({ height, y });
	}, [height, y]);

	const play = () => {
		const { height, y } = boardSize;
		const halfBoardHeight = Math.floor(height / 2 + Math.abs(y * 2));

		setTimeout(() => {
			//todo: why it is scrolling up?
			window.scrollTo({ top: halfBoardHeight, behavior: "smooth" });
		}, 100);
	};

	return <Button data-testid="start-button" text="Play" onClick={play} />;
};

export default StartButton;
