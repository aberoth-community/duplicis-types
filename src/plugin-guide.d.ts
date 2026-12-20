/**
 * Player-facing guide for one plugin, shipped as JSON and named by `duplicis.guide` in the
 * plugin's `package.json`. The settings plugin shows it from the plugin's info button.
 *
 * Write it for players, not developers. Text may mark names of buttons, settings and keys with
 * `**bold**`; nothing else is parsed.
 */
export interface PluginGuide {
  /** Where to find the plugin, such as its sidebar icon, hotkey or chat command. */
  access?: string[]
  /** Opening paragraphs: what the plugin is for. */
  intro: string[]
  /** Topics that explain how to use it. */
  sections?: PluginGuideSection[]
  /** Every visible setting, in the order and nesting the settings show. */
  options?: PluginGuideOption[]
  /** Shown in place of the options list, for plugins with nothing but the on/off switch. */
  noOptions?: string
}

/** A titled topic of a {@link PluginGuide}. */
export interface PluginGuideSection {
  title: string
  paragraphs?: string[]
  list?: string[]
}

/** One setting described by a {@link PluginGuide}. */
export interface PluginGuideOption {
  name: string
  /** Default value, as the player sees it. */
  default?: string
  text: string
  /** Sub-options, shown under this one. */
  options?: PluginGuideOption[]
}
