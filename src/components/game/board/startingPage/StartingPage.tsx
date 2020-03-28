import React, { FC } from "react";
import HeroText from "./heroText/HeroText";
import StartButton from "./startButton/StartButton";
import styles from "./StartingPage.module.scss";

interface IProps {}

const StartingPage: FC<IProps> = () => {
	return (
		<div className={styles.startingPage}>
			<HeroText />
			<StartButton />
		</div>
	);
};

export default StartingPage;
