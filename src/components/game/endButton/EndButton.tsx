import React, { FC } from "react";
import Button from "../../button/Button";
import styles from "./EndButton.module.scss";

export interface IEndButton {
	endButtonDisabled?: boolean;
}

interface IProps {}

const EndButton: FC<IProps> = () => {
	return (
		<Button onClick={() => {}} text="Exit" small className={styles.endButton} />
	);
};

export default EndButton;
