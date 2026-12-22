declare module '@duplicis/plugin-npc-extras' {
  export interface MobInfo {
    readonly name: string
    readonly uniqueMob: boolean | null
    readonly minHp: number | null
    readonly maxHp: number | null
    readonly baseExp: number | null
    readonly challengeLevel: number | null
    readonly superFastSpawn: number | null
    readonly fastSpawn: number | null
    readonly averageSpawn: number | null
    readonly longSpawn: number | null
  }
  /** Case-insensitive catalog lookup; missing observations are null. */
  export function getMobInfo(name: string): MobInfo | undefined
}

declare module '@duplicis/plugin-auth' {
  import { Duplicis } from '@duplicis/types'
  export const AuthPlugin: Duplicis.PluginConstructor
  /** A character in the saved login list, without its password. */
  export interface SavedCharacter {
    name: string
    realm: string
  }
  /** Characters saved in the current profile's login list, most recently used first. */
  export function savedCharacters(): Promise<SavedCharacter[]>
  export default AuthPlugin
}

declare module '@duplicis/plugin-settings' {
  import type { Snippet } from 'svelte'
  import { Duplicis, type Aberoth } from '@duplicis/types'

  export interface PluginSideMenuProps {
    plugin: Duplicis.PluginConstructor
    title: string
    settingsLabel?: string
    sticky?: boolean
    /** Replaces the visible title, such as with view tabs; the title remains the accessible heading. */
    heading?: Snippet
    actions?: Snippet
    children: Snippet
  }
  export const PluginSideMenu: import('svelte').Component<PluginSideMenuProps>

  export interface ColorPickerProps {
    id?: string
    value: string
    label?: string
    onchange: (color: string) => unknown | Promise<unknown>
    element?: HTMLElement
  }
  export const ColorPicker: import('svelte').Component<ColorPickerProps, {}, 'element'>
  export const AppMixin: Duplicis.Target<Aberoth.AppConstructor>
  export const GameMixin: Duplicis.Target<Aberoth.GameConstructor>
  export const ConnectionMixin: Duplicis.Target<Aberoth.ConnectionConstructor>
  export const SettingPlugin: Duplicis.PluginConstructor & {
    /** Open settings, optionally selecting a plugin's configuration. */
    openMenu(plugin?: Duplicis.PluginConstructor): void
  }
  export default SettingPlugin
}

declare module '@duplicis/plugin-chat-system' {
  import type { Duplicis, ChatCommand, ChatSystemApi, Disposer } from '@duplicis/types'
  export const ChatSystemPlugin: Duplicis.PluginConstructor
  export const AppMixin: Duplicis.Target<import('@duplicis/types').Aberoth.AppConstructor>
  export const MAX_SPEECH_LENGTH: 229
  export const INDICATOR_THRESHOLD: 6
  /** Credential and identity prompts, which must never be recorded or echoed elsewhere. */
  export function isServerPrompt(text: string): boolean
  /** Available after chat onLoad(); undefined before initialization and after teardown. */
  export function getChatSystem(): ChatSystemApi | undefined
  /** Register during the owner's onLoad(). Returns a disposer; owner exit also unregisters it. */
  export function registerCommand(command: ChatCommand): Disposer
  export type {
    ChatCommand,
    ChatSystemApi,
    ChatSnapshot,
    SendResult,
    HintOptions,
  } from '@duplicis/types'
  export default ChatSystemPlugin
}

declare module '@duplicis/plugin-chat-window' {
  import type { Duplicis } from '@duplicis/types'
  export const ChatWindowPlugin: Duplicis.PluginConstructor
  export default ChatWindowPlugin
}
