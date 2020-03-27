import React, { FC } from "react";
import styles from "./Button.module.scss";
import classNames from "classnames";

interface IProps {
	text: string;
	onClick: () => void;
	className?: string;
}

const Button: FC<IProps> = ({ text, onClick, className, ...props }) => {
	const classes = classNames([styles.button, className]);

	return (
		<button {...props} className={classes} onClick={onClick}>
			{text}
		</button>
	);
};

export default Button;
