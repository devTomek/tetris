import React from "react";
import { render } from "@testing-library/react";
import StartButton from "./StartButton";
import "@testing-library/jest-dom/extend-expect";
import { sleep } from "../../../../../testUtils";

//todo
jest.mock("react-redux", () => ({
	useSelector: () => ({ height: 999, y: -11 }),
}));

describe("StartButton", () => {
	test("should scroll page to half when click", async () => {
		//Arrange
		window.scrollTo = jest.fn();
		const { getByTestId } = render(<StartButton />);

		//Act
		getByTestId("start-button").click();
		await sleep(100);

		//Assert
		expect(window.scrollTo).toHaveBeenCalledWith({
			top: 521,
			behavior: "smooth",
		});
	});
});
