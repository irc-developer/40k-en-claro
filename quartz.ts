import { loadQuartzConfig, loadQuartzLayout } from "./quartz/plugins/loader/config-loader"
import { frameRegistry } from "./quartz/components/frames/registry"
import { EditorialFrame } from "./site/EditorialFrame"

frameRegistry.register(EditorialFrame.name, EditorialFrame, "40k-en-claro")

const config = await loadQuartzConfig()
export default config
export const layout = await loadQuartzLayout()
