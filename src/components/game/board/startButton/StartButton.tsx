import React from "react";
import Button from "../../../button/Button";

interface IProps {}

const StartButton: React.FC<IProps> = () => {
	const play = () => {};

	return (
		<div>
			<Button text="Play" onClick={play} />
		</div>
	);
};

export default StartButton;
