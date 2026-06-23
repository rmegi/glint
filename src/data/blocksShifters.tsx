import type { UiBlock } from './blocks'
import { uiBlocks } from './blocks'
import { shiftersPreviewMap } from '../components/blocks/previews'

export const uiBlocksShifters: UiBlock[] = uiBlocks.map((block) => ({
  ...block,
  Preview: shiftersPreviewMap[block.id as keyof typeof shiftersPreviewMap] ?? block.Preview,
}))
