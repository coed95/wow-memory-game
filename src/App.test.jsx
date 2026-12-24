import { afterEach, describe, expect, test, vi } from "vitest";
import { act, render, screen, fireEvent } from "@testing-library/react";
import App from "./App";
import userEvent from "@testing-library/user-event";

vi.mock("./utils/shuffleCards", () => ({
    default: (cards) => [...cards]
}));

function loseGame() {
    vi.useFakeTimers();

    render(<App />);

    const cards = screen.getAllByRole("button");
    fireEvent.click(cards[0]);

    act(() => {
        vi.advanceTimersByTime(1250);
    });

    const newCards = screen.getAllByRole("button");
    fireEvent.click(newCards[1]);
}

describe("App", () => {
    afterEach(() => {
        vi.useRealTimers();
    });

    test("renders five cards when the game starts", () => {
        render(<App />);

        const cards = screen.getAllByRole("button");

        expect(cards).toHaveLength(5);
    });

    test("increases the score when an unselected card is clicked", async () => {
        const user = userEvent.setup();

        render(<App />);

        expect(screen.getByText("Score: 0")).toBeInTheDocument();

        const cards = screen.getAllByRole("button");
        await user.click(cards[0]);

        expect(screen.getByText("Score: 1")).toBeInTheDocument();
    });

    test("ends the game when an already selected card is clicked", () => {
        loseGame();
        expect(screen.getByText("Defeat")).toBeInTheDocument();
    });

    test("restarts the game and resets the score", () => {
        loseGame();

        const playAgainButton = screen.getByRole("button", { name: /^play again$/i });
        fireEvent.click(playAgainButton);

        expect(screen.getByText("Score: 0")).toBeInTheDocument();

        const cards = screen.getAllByRole("button");
        expect(cards).toHaveLength(5);
    });

    test("keeps the best score after restarting the game", () => {
        loseGame();

        expect(screen.getByText("Best score: 1")).toBeInTheDocument();

        const playAgainButton = screen.getByRole("button", { name: /^play again$/i });
        fireEvent.click(playAgainButton);

        expect(screen.getByText("Best score: 1")).toBeInTheDocument();
    });

    test("wins the game after selecting all nine unique cards", () => {
        vi.useFakeTimers();

        render(<App />);

        for (let i = 0; i < 9; i++) {
            const cards = screen.getAllByRole("button");
            fireEvent.click(cards[0]);

            act(() => {
                vi.advanceTimersByTime(1250);
            });
        }

        expect(screen.getByText("Victory")).toBeInTheDocument();
    });
});