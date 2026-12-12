const { Plugin, Style, SettingsPage, Store } = require("@opencode/plugin/gui")
const { Schema } = require("effect")
const { createComponent } = require("solid-js")

const FILL = "calc(100% - 4rem)"

function parse(raw) {
  const value = typeof raw === "number" || typeof raw === "string" ? Number(raw) : NaN
  return Number.isFinite(value) && value > 0 ? Math.round(value) : undefined
}

function rule(max) {
  const width = max ? `min(${max}px, ${FILL})` : FILL
  return `
:root[data-timeline-width="wide"] {
  --container-session: max(min(1000px, 100%), ${width}) !important;
}
`
}

function describe() {
  const box = document.createElement("div")
  for (const text of [
    "In pixels. Leave empty for no limit, or for the value read from opencode.json.",
    "Values below 1000 have no effect.",
  ]) {
    const line = document.createElement("div")
    line.textContent = text
    box.appendChild(line)
  }
  return box
}

module.exports = Plugin.define({
  stores: {
    prefs: Store.global(Schema.Struct({ maxWidth: Schema.String }), { maxWidth: "" }),
  },
  setup(ctx) {
    ctx.add(Style, rule(parse(ctx.options && ctx.options.maxWidth)))

    try {
      const prefs = ctx.stores.prefs
      const saved = () => parse(prefs.value.maxWidth)
      const ui = ctx.ui

      ctx.add(Style, () => {
        const max = saved()
        return max ? rule(max) : undefined
      })

      ctx.add(SettingsPage, {
        id: "wide-chat",
        title: "Wide Chat",
        entries: [{ id: "maxWidth", title: "Maximum chat width", keywords: "wide width limit" }],
        render: () =>
          createComponent(ui.SettingsLayout, {
            title: "Wide Chat",
            description: "Applies when Timeline width is set to Wide.",
            get children() {
              return createComponent(ui.SettingsSection, {
                get children() {
                  return createComponent(ui.SettingsRow, {
                    id: "maxWidth",
                    title: "Maximum chat width",
                    description: describe(),
                    get children() {
                      return createComponent(ui.TextInput, {
                        label: "Maximum chat width",
                        placeholder: "No limit",
                        get value() {
                          return prefs.value.maxWidth
                        },
                        get invalid() {
                          const text = prefs.value.maxWidth
                          return text.trim() !== "" && saved() === undefined
                        },
                        onInput: (text) => {
                          prefs.update((draft) => {
                            draft.maxWidth = text
                          })
                        },
                      })
                    },
                  })
                },
              })
            },
          }),
      })
    } catch (error) {
      console.error("opencode-wide-chat: settings page unavailable", error)
    }
  },
})
