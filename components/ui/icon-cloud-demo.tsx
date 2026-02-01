import { IconCloud } from "./interactive-icon-cloud"

export function IconCloudDemo() {
  return (
    <div className="relative flex size-full max-w-4xl items-center justify-center overflow-hidden rounded-lg border border-white/10 bg-black/20 backdrop-blur-sm px-8 pb-8 pt-4">
      <IconCloud />
    </div>
  )
}

// Component specifically for the "All Your Business Tools, Connected" section
export function BusinessToolsIconCloud() {
  return <IconCloud />
}
