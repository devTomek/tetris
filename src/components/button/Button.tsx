import React, { FC } from "react";
import styles from "./Button.module.scss";
import classNames from "classnames";

interface IProps {
	text: string;
	onClick: () => void;
	className?: string;
	small?: boolean;
	medium?: boolean;
	large?: boolean;
}

const Button: FC<IProps> = ({
	text,
	onClick,
	className = "",
	small = false,
	medium = false,
	large = false,
	...props
}) => {
	const classes = classNames([
		styles.button,
		className,
		small && styles.small,
		medium && styles.medium,
		large && styles.large,
	]);

	return (
		<button {...props} className={classes} onClick={onClick}>
			{text}
		</button>
	);
};

export default Button;
