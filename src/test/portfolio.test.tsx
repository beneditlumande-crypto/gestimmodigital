import { fireEvent, render, screen, within, cleanup } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, describe, expect, it } from "vitest";
import PortfolioSection from "@/components/PortfolioSection";

afterEach(cleanup);

describe("Portfolio demonstrations", () => {
  it("filters each sector and restores all six demonstrations", () => {
    render(<MemoryRouter><PortfolioSection /></MemoryRouter>);
    const grid = screen.getByTestId("portfolio-grid");
    expect(within(grid).getAllByRole("article")).toHaveLength(6);
    for (const sector of ["Immobilier", "E-commerce", "Restauration", "Hôtellerie", "Entreprise", "Formation"]) {
      fireEvent.click(screen.getByRole("button", { name: sector }));
      expect(within(grid).getAllByRole("article")).toHaveLength(1);
      expect(within(grid).getByText(sector, { exact: true })).toBeVisible();
    }
    fireEvent.click(screen.getByRole("button", { name: "Tous" }));
    expect(within(grid).getAllByRole("article")).toHaveLength(6);
  });

  it("opens an interactive concept without offering a real payment", () => {
    render(<MemoryRouter initialEntries={["/?secteur=E-commerce"]}><PortfolioSection /></MemoryRouter>);
    fireEvent.click(screen.getByRole("button", { name: "Voir la démonstration : Boutique E-commerce" }));
    const dialog = screen.getByRole("dialog");
    fireEvent.click(within(dialog).getByRole("button", { name: "Paiement" }));
    expect(within(dialog).getByText("Un exemple de parcours de paiement. Aucun paiement réel n’est effectué ici.")).toBeVisible();
    expect(within(dialog).getByRole("link", { name: "Créer mon projet" })).toHaveAttribute("href", "/devis");
  });
});