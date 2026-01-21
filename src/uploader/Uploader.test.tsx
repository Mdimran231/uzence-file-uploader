import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { Uploader } from "./Uploader"
import { expect, test } from "vitest"

test("upload button is keyboard accessible", async () => {
  render(<Uploader failAt={null} />)

  const dropzone = screen.getByRole("button", { name: /upload/i })
  await userEvent.tab()

  expect(dropzone).toHaveFocus()
})

test("shows error when server fails", async () => {
  render(<Uploader failAt={0} />)

  const dropzone = screen.getByRole("button")
  const file = new File(["hello"], "test.txt")

  await userEvent.upload(dropzone.querySelector("input")!, file)

  const start = await screen.findByText(/start upload/i)
  await userEvent.click(start)

  expect(await screen.findByRole("alert")).toBeInTheDocument()
})
