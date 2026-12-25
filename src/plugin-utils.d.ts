import type Duplicis from './duplicis'
import type { ColorHex, Scale, Vec2 } from './unit'

export type Disposer = () => void
export type Realm =
  | 'white'
  | 'black'
  | 'green'
  | 'red'
  | 'purple'
  | 'yellow'
  | 'cyan'
  | 'blue'
  | 'arcane knowledge'
  | 'arcane power'
  | 'arcane life'
  | 'arcane creation'
  | 'unknown'
export type TimeOfDay =
  | 'midnight'
  | 'after midnight'
  | 'dawn'
  | 'morning'
  | 'late morning'
  | 'noon'
  | 'afternoon'
  | 'late afternoon'
  | 'evening'
  | 'night'
export interface UtilityRealm {
  /** Current realm, identified from the native realm-icon canvas. */
  getSnapshot(): Realm
  /** Subscribe to future realm samples, including repeated values. No initial callback. */
  observe(callback: (realm: Realm) => void): Disposer
}
export type KeyBindingAction = 'up' | 'down' | 'left' | 'right' | 'fight'
/** Accepted profile configuration, not a server acknowledgement. */
export type KeyBindingsSnapshot = Readonly<
  Record<KeyBindingAction, { readonly key: string; readonly code: number }>
>
export interface UtilityKeyBindings {
  /** Undefined while the key-bindings provider is unloaded or its configuration is invalid. */
  getSnapshot(): KeyBindingsSnapshot | undefined
}
export type UtilityResult =
  { status: 'ok' } | { status: 'not-ready' | 'unsupported-client' | 'invalid-argument' | 'failed' }
export type TextIntent = 'notification' | 'hint' | 'raw'

/** Shared, runtime game constants (available from @duplicis/core). */
export interface GameConstants {
  readonly TextCommand: { readonly New: 8; readonly Move: 9 }
  readonly TextId: {
    readonly ClearAll: 0
    readonly BottomMessage: 2
    readonly Hint: 3
    readonly TopMessage: 4
    readonly Notification: 65001
  }
  readonly TextPosition: { readonly CenterY: 65535 }
  readonly SubwindowId: {
    readonly MainCanvas: 0
    readonly RealmIcon: 3
    readonly FirstItem: 10
    readonly FirstInventory: 19
    readonly Accessories: readonly [34, 35, 36, 37, 38, 39]
  }
  readonly KeyAction: {
    readonly Pressed: 0
    readonly Released: 1
    readonly Typed: 2
    readonly Special: 11
    readonly BufferSpeech: 12
    readonly DropEquipped: 13
  }
  readonly SpecialAction: {
    readonly BeginFighting: 1
    readonly EndFighting: 2
    readonly AboutToSpeak: 5
    readonly SpeakBuffer: 6
  }
  readonly KeyCode: {
    readonly Backspace: 8
    readonly Enter: 13
    readonly Control: 17
    readonly Escape: 27
  }
  readonly MouseButton: { readonly Left: 1; readonly Right: 3 }
  readonly MouseAction: { readonly Pressed: 0; readonly Released: 1 }
}

export interface GameColors {
  readonly FriendlyName: ColorHex
  readonly HarmonyName: ColorHex
  readonly UnfriendlyName: ColorHex
  readonly PlayerDamage: ColorHex
  readonly MobDamage: ColorHex
  readonly MobDeath: ColorHex
  readonly Health: ColorHex
  readonly MissingHealth: ColorHex
  readonly ThirstyHealth: ColorHex
  readonly DiseasedHealth: ColorHex
  readonly Poison: ColorHex
  readonly Ember: ColorHex
  readonly Drain: ColorHex
}

export interface UtilitySession {
  readonly id: number
  readonly inputReady: boolean
  readonly textReady: boolean
  readonly playerName: string
  readonly scale: Readonly<Scale>
}

export interface TextCommand extends Vec2 {
  id: number
  type: number
  text: string | null
  offset: number
  font: number | null
  specialY: boolean
}

export interface TextEvent {
  /** Existing native slot content, provided transiently for preservation transforms. */
  readonly previousText?: string
  readonly source: 'native' | 'local'
  readonly intent: TextIntent
  readonly sessionId: number
  readonly windowId: number
  readonly color: string | undefined
  readonly raw: Readonly<TextCommand>
  readonly command: Readonly<TextCommand>
}

export interface TextDisplayOptions extends Partial<Vec2> {
  id: number
  text: string
  type?: number
  windowId?: number
  offset?: number
  font?: number
  specialY?: boolean
  intent?: TextIntent
  /** Skip a specific compositor while still notifying other consumers. */
  skip?: symbol
}

export interface RenderedText extends Readonly<TextCommand> {
  readonly sessionId: number
  readonly windowId: number
  readonly color: string | undefined
}

export interface UtilityText {
  observe(callback: (event: TextEvent) => void, stage?: 'raw' | 'rendered'): Disposer
  transform(
    callback: (event: TextEvent) => TextCommand | void,
    options?: { priority?: number; token?: symbol },
  ): Disposer
  display(options: TextDisplayOptions): UtilityResult & { dispose?: Disposer }
  clear(id: number, windowId?: number): UtilityResult
  /** Current non-UI text, not a message history. */
  getSnapshot(windowId?: number): readonly RenderedText[]
  isReservedTextId(id: number): boolean
  /** CSS font of a native font index (null is the default font), e.g. "italic 12px serif". */
  fontFor(font: number | null): string | undefined
}

export interface UtilityNames {
  /** Known NPC/mob label, matched case-insensitively. False does not prove a name is a player. */
  isNpcName(name: string): boolean
  isNameColor(color: unknown): boolean
  isSpecificName(text: string, color: unknown, name: string): boolean
  /**
   * A player name for matching: without the "*" a recently renamed character's tag shows, the
   * "!" a wanted player's tag shows, or surrounding whitespace. Compare results
   * case-insensitively. Use this before comparing names from tags, settings or other sources.
   */
  plainName(name: string): string
  /** `plainName` capitalized as the game shows characters: "tomgass*" becomes "Tomgass". */
  characterName(name: string): string
  findPlayerText(): RenderedText | undefined
  findAuthor(origin: Vec2 & { offset: number; windowId?: number }): string | undefined
}

export interface ItemGridAnchors {
  readonly accessoriesTopRight: Readonly<Vec2>
  readonly inventoryBottomRight: Readonly<Vec2>
}

export interface UtilityHelpers {
  /** Fixed group anchors in canvas pixels; scale is game scale, not item scale. Invalid geometry throws RangeError. */
  itemGridAnchors(width: number, height: number, scale: number): ItemGridAnchors
  /** Hex (#rgb/#rgba/#rrggbb/#rrggbbaa), comma-separated rgb()/rgba(), or white. Invalid input returns undefined. */
  toRgba(color: unknown): string | undefined
  /** Single ASCII letter/digit, Space, or Escape. Modifiers and other names return undefined. */
  keyCode(key: unknown): number | undefined
  isItemWindow(id: number): boolean
  isAccessoryWindow(id: number): boolean
  isEditableTarget(event: Event, activeElement?: Element | null): boolean
  countLines(text: string): number
  wrapText(text: string, maxLineLength?: number): { text: string; lineCount: number }
  /** Time of day as NPCs report it, at a Unix time in ms (default: now). */
  timeOfDay(now?: number): TimeOfDay
}

/** A small image from the game's global resource cache, identified once when first cached. */
export interface ItemImage {
  /** Global resource cache ID. */
  readonly resourceId: number
  /** PNG data URL of the image at its unscaled size, so it is the same at every screen size. */
  readonly dataUrl: string
  /** Name of the known item whose image this is, or undefined when no known item matches. */
  readonly name: string | undefined
}

/** An item window under the pointer, on the game canvas or a slot with `data-window-id`. */
export interface HoveredItem {
  readonly windowId: number
  /** Undefined until the window's image has been seen being cached. */
  readonly image: ItemImage | undefined
}

/** Item images, named when the game first caches them, and the item under the pointer. */
export interface UtilityItems {
  /** Known item images by item name: built in, learned and registered. */
  dataUrls(): Readonly<Record<string, readonly string[]>>
  /** The image last drawn into an item window. */
  inWindow(windowId: number): ItemImage | undefined
  getHovered(): HoveredItem | undefined
  /** Receive the hovered item when it or its image changes. No initial callback. */
  observeHovered(callback: (item: HoveredItem | undefined) => void): Disposer
  /** Name an item image until the owner exits. `dataUrl` comes from `ItemImage.dataUrl`. */
  register(name: string, dataUrl: string): Disposer
  /** Remember an item image across sessions. Resolves false when nothing could be saved. */
  learn(name: string, dataUrl: string): Promise<boolean>
  /** Forget learned images of an item, or only the given one. Built-in images stay. */
  forget(name: string, dataUrl?: string): Promise<boolean>
}

export interface UtilityInput {
  sendKey(
    code: number,
    action: GameConstants['KeyAction'][keyof GameConstants['KeyAction']],
  ): UtilityResult
  sendSpecialAction(
    action: GameConstants['SpecialAction'][keyof GameConstants['SpecialAction']],
  ): UtilityResult
  pressAndRelease(code: number): UtilityResult
  /** Low-level native transport; bypasses chat commands. No automatic retries. */
  sendBufferedText(text: string): UtilityResult
}

export interface UtilityMouse {
  /** Coordinates are protocol pixels relative to this subwindow, not CSS pixels. */
  send(
    options: Vec2 & {
      windowId: number
      button: GameConstants['MouseButton'][keyof GameConstants['MouseButton']]
      action: GameConstants['MouseAction'][keyof GameConstants['MouseAction']]
    },
  ): UtilityResult
}

export interface PluginUtilsScope {
  readonly realm: UtilityRealm
  readonly nameLabels: UtilityNameLabels
  readonly keyBindings: UtilityKeyBindings
  readonly owner: string
  readonly profileId: number | undefined
  readonly active: boolean
  readonly constants: GameConstants
  readonly colors: GameColors
  readonly helpers: UtilityHelpers
  readonly names: UtilityNames
  readonly input: UtilityInput
  readonly mouse: UtilityMouse
  readonly items: UtilityItems
  readonly text: UtilityText
  readonly session: {
    getSnapshot(): UtilitySession
    observe(callback: (session: UtilitySession) => void): Disposer
  }
  /** Register plugin-owned cleanup (also runs when onExit throws). */
  own(cleanup: Disposer): Disposer
  /** Report metadata only; never pass messages, drafts, or credentials. */
  report(message: string): void
  dispose(): void
}

/** A separate annotation; never changes the target's native text or hit box. */
export interface NameLabel {
  /** Stable key unique across this plugin's providers. */
  readonly key: string
  readonly targetId: number
  /** Guard against a native text ID being reused for a different name. */
  readonly name: string
  readonly text: string
  readonly position?: 'above' | 'left' | 'right'
  /** Join the lowest compatible row. False creates an exclusive row. Default: false. */
  readonly shareLine?: boolean
  /** Preferred side within a shared row. Default yields to the other label's preference. */
  readonly alignment?: 'default' | 'left' | 'right'
  readonly color?: string
  /** Native font code; defaults to the name's font. */
  readonly font?: number
  /** Lower numbers are placed first, closest to the name. Default: 0. */
  readonly priority?: number
  /** Font size multiplier, clamped to 0.25–4. Default: 1. */
  readonly scale?: number
  /**
   * Multiplier for the gap between the name and a left or right label's row, clamped to 0–4.
   * A shared row uses its smallest value. Ignored above names. Default: 1.
   */
  readonly spacing?: number
  /**
   * Vertical placement of a left or right label. `baseline` labels share the name's baseline,
   * with further rows stacked upward. `top` labels form a separate stack in the same column: the
   * first row's top meets the top of the name's text and further rows follow below it, so a top
   * and a baseline label can sit one above the other beside the name. Above-name labels ignore
   * it. Default: baseline.
   */
  readonly verticalAlign?: 'baseline' | 'top'
}

export interface UtilityNameLabels {
  /** Called once per frame with current native name tags. Automatically removed on owner exit. */
  register(read: (names: readonly RenderedText[]) => readonly NameLabel[]): Disposer
}

export interface PluginUtils {
  readonly realm: UtilityRealm
  readonly keyBindings: UtilityKeyBindings
  readonly constants: GameConstants
  readonly colors: GameColors
  readonly helpers: UtilityHelpers
  readonly names: UtilityNames
  readonly items: Pick<UtilityItems, 'dataUrls' | 'inWindow' | 'getHovered'>
  readonly session: { getSnapshot(): UtilitySession }
  forPlugin(plugin: Duplicis.Plugin): PluginUtilsScope
}
