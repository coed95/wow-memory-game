import { describe, test, expect } from "vitest";
import selectCards from "./selectCards";
import cards from "../data/cards";

describe("selectCards", () => {
    test("returns five unique cards", () => {
        const selectedCards = selectCards(cards, []);

        expect(selectedCards).toHaveLength(5);

        const ids = selectedCards.map(card => card.id);
        const uniqueIds = new Set(ids);

        expect(uniqueIds.size).toBe(ids.length);
    });

    test("always includes at least one unselected card", () => {
        const selectedIds = [1, 2, 3, 4, 5, 6, 7, 8];

        const selectedCards = selectCards(cards, selectedIds);
        const ids = selectedCards.map(card => card.id);

        expect(ids).toContain(9);
    });
});