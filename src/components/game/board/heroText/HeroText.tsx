import React, { FC } from "react";
import styles from "./HeroText.module.scss";

interface IProps {}

const HeroText: FC<IProps> = () => {
	return (
		<div className={styles.heroText}>
			<p>Tetris</p>
		</div>
	);
};

export default HeroText;
