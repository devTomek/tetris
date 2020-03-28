import React, { FC } from "react";
import styles from "./Tetris.module.scss";

interface IProps {}

const Tetris: FC<IProps> = () => {
	return <div className={styles.tetris}></div>;
};

export default Tetris;
