import { Uploader } from "../uploader/Uploader"
import type { Meta, StoryObj } from "@storybook/react"

const meta: Meta<typeof Uploader> = {
  title: "System/Uploader",
  component: Uploader
}

export default meta

export const Success: StoryObj<typeof Uploader> = {
  args: { failAt: null }
}

export const FailAtChunk3: StoryObj<typeof Uploader> = {
  args: { failAt: 2 }
}
