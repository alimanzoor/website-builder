import type { Data as PuckData } from "@puckeditor/core"
import { create } from "zustand"
import { devtools, persist } from "zustand/middleware"

import { slugify, uniqueCopyName, uniqueSlug } from "./slug"
import { getTemplate } from "./templates"

export type Site = {
  slug: string
  name: string
  description?: string
  templateId: string
  data: PuckData
  updatedAt: number
}

type AppState = {
  sites: Record<string, Site>
  createSite: (
    slug: string,
    name: string,
    templateId: string,
    data: PuckData,
    description?: string,
  ) => void
  updateSiteData: (slug: string, data: PuckData) => void
  deleteSite: (slug: string) => void
  cloneSite: (sourceSlug: string) => string | null
  cloneTemplate: (
    templateId: string,
    name: string,
    description?: string,
  ) => string | null
  getSite: (slug: string) => Site | undefined
  listSites: () => Site[]
  siteNameExists: (name: string) => boolean
}

// Deep-clone Puck data so cloned sites don't share references with their
// source. structuredClone is available in all modern browsers and Node 17+.
function deepCloneData(data: PuckData): PuckData {
  return structuredClone(data)
}

// Middleware order matters: devtools wraps persist so DevTools sees the
// rehydrated state and labels each subsequent action. devtools is a no-op
// when the Redux DevTools browser extension isn't installed, and we leave it
// enabled in production so debugging shipped builds stays possible.
export const useAppStore = create<AppState>()(
  devtools(
    persist(
      (set, get) => ({
        sites: {},

        createSite: (slug, name, templateId, data, description) => {
          set(
            (state) => ({
              sites: {
                ...state.sites,
                [slug]: {
                  slug,
                  name,
                  description,
                  templateId,
                  data,
                  updatedAt: Date.now(),
                },
              },
            }),
            false,
            "createSite",
          )
        },

        updateSiteData: (slug, data) => {
          set(
            (state) => {
              const existing = state.sites[slug]
              if (!existing) return state
              return {
                sites: {
                  ...state.sites,
                  [slug]: { ...existing, data, updatedAt: Date.now() },
                },
              }
            },
            false,
            "updateSiteData",
          )
        },

        deleteSite: (slug) => {
          set(
            (state) => {
              if (!(slug in state.sites)) return state
              const next = { ...state.sites }
              delete next[slug]
              return { sites: next }
            },
            false,
            "deleteSite",
          )
        },

        cloneSite: (sourceSlug) => {
          const source = get().sites[sourceSlug]
          if (!source) return null
          const all = Object.values(get().sites)
          const newName = uniqueCopyName(
            source.name,
            all.map((s) => s.name),
          )
          const newSlug = uniqueSlug(
            slugify(newName),
            all.map((s) => s.slug),
          )
          get().createSite(
            newSlug,
            newName,
            source.templateId,
            deepCloneData(source.data),
            source.description,
          )
          return newSlug
        },

        // Caller is responsible for the description. Pre-fill the template's
        // default description in the UI so users can edit or clear it; this
        // store action just persists what's passed.
        cloneTemplate: (templateId, name, description) => {
          const template = getTemplate(templateId)
          if (!template) return null
          const newSlug = uniqueSlug(slugify(name), Object.keys(get().sites))
          get().createSite(
            newSlug,
            name,
            templateId,
            deepCloneData(template.data),
            description,
          )
          return newSlug
        },

        getSite: (slug) => get().sites[slug],

        listSites: () =>
          Object.values(get().sites).sort((a, b) => b.updatedAt - a.updatedAt),

        siteNameExists: (name) =>
          Object.values(get().sites).some((s) => s.name === name),
      }),
      {
        name: "restaurant-builder-storage",
        // Only persist the data, not the action functions (Zustand recreates
        // them from the factory on every load).
        partialize: (state) => ({ sites: state.sites }),
      },
    ),
    { name: "restaurant-builder-store" },
  ),
)
