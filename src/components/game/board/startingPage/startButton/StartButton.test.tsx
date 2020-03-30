import React from "react";
import { render } from "@testing-library/react";
import StartButton from "./StartButton";
import "@testing-library/jest-dom/extend-expect";
import BoardContext from "../../BoardContext";
import { sleep } from "../../../../../testUtils";

test("should scroll page to half when click", async () => {
	//Arrange
	const scrollTo = (window.scrollTo = jest.fn());
	const { getByTestId } = render(
		<BoardContext.Provider value={{ height: 999, y: 11 }}>
			<StartButton />
		</BoardContext.Provider>
	);

	//Act
	getByTestId("start-button").click();
	await sleep(100);

	//Assert
	expect(scrollTo).toHaveBeenCalledWith({
		top: 521,
		behavior: "smooth"
	});
});
