import React, { FC, useContext, useEffect, useState } from "react";
import Button from "../../../../button/Button";
import BoardContext from "../../BoardContext";
import { initialBoardSize, IBoardSize } from "../../Board";

interface IProps {}

const StartButton: FC<IProps> = () => {
	const { height, y } = useContext(BoardContext);
	const [boardSize, setBoardSize] = useState<IBoardSize>(initialBoardSize);

	useEffect(() => {
		setBoardSize({ height, y: y });
	}, [height, y]);

	const play = () => {
		const { height, y } = boardSize;
		const halfBoardHeight = height / 2 + Math.abs(y * 2);
		setTimeout(() => {
			window.scrollTo({ top: halfBoardHeight, behavior: "smooth" });
		}, 100);
	};

	return (
		<div>
			<Button text="Play" onClick={play} />
		</div>
	);
};

export default StartButton;
