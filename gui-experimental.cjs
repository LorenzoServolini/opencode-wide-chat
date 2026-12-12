const { Plugin, Style } = require("@opencode/plugin/gui")

const FILL = "calc(100% - 4rem)"

function width(options) {
  const raw = options && options.maxWidth
  const max = typeof raw === "number" || typeof raw === "string" ? Number(raw) : NaN
  if (!Number.isFinite(max) || max <= 0) return FILL
  return `min(${Math.round(max)}px, ${FILL})`
}

module.exports = Plugin.define({
  setup(ctx) {
    ctx.add(
      Style,
      `
:root[data-timeline-width="wide"] {
  --container-session: max(min(1000px, 100%), ${width(ctx.options)}) !important;
}
`,
    )
  },
})
