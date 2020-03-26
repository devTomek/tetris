import React from "react";
import "./App.module.scss";
import Game from "./components/game/Game";

interface IProps {}

const App: React.FC<IProps> = () => {
	return <Game />;
};

export default App;
