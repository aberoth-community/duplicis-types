import { JSONSchemaForNPMPackageJsonFiles } from '@schemastore/package'

export interface PackageJSON extends JSONSchemaForNPMPackageJsonFiles {
  name: string
  version: string
  i18n?: Record<string, string>
  duplicis?: {
    hideFromSettings?: boolean
    optional?: boolean
    displayName?: string
    /** Initial enabled state for a new profile entry; defaults to true. */
    enabledByDefault?: boolean
    /**
     * Path of the plugin's player guide, a JSON `PluginGuide`, relative to the package
     * root. The settings plugin shows it from the plugin's info button, even while the plugin
     * is turned off, so it is read without importing the plugin.
     */
    guide?: string
  }
  importmap?: Record<string, string>
  engines?: JSONSchemaForNPMPackageJsonFiles['engines'] | { duplicis?: string }
}

export default PackageJSON
