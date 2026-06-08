import { render, screen } from "@testing-library/react"
import Home from "./page"

describe("Home", () => {
  it("renders the initial page", () => {
    render(<Home />)

    expect(
      screen.getByRole("heading", {
        name: "To get started, edit the page.tsx file.",
      }),
    ).toBeInTheDocument()
  })
})
