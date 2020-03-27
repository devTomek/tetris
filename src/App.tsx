import React, { FC } from "react";
import "./App.module.scss";
import Game from "./components/game/Game";

interface IProps {}

const App: FC<IProps> = () => {
	return <Game />;
};

export default App;
