import React, { FC } from "react";
import Button from "../../../../button/Button";
import { useSelector } from "react-redux";
import { getBoardSize } from "../../boardSlice";

export interface IStartButton {
	started: boolean;
}

interface IProps {}

const StartButton: FC<IProps> = () => {
	const { height, y } = useSelector(getBoardSize);

	const play = () => {
		const halfBoardHeight = Math.floor(height / 2 + Math.abs(y * 2));

		setTimeout(() => {
			//todo: why it is scrolling up?
			window.scrollTo({ top: halfBoardHeight, behavior: "smooth" });
		}, 100);
	};

	return <Button data-testid="start-button" text="Play" onClick={play} />;
};

export default StartButton;
