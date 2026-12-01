// Single access point for site content. Today it reads local JSON in content/;
// later this is the only file that changes when content moves to a CMS.
// Each collection is shaped like a future CMS collection, so keep field names stable.
import site from '~/content/site.json'
import services from '~/content/services.json'
import projects from '~/content/projects.json'
import materials from '~/content/materials.json'
import templates from '~/content/templates.json'
import testimonials from '~/content/testimonials.json'
import kitchenHero from '~/content/kitchen-hero.json'

const materialById = new Map(materials.map((m) => [m.id, m]))

export const PROJECT_TYPES = ['kitchen', 'bathroom', 'laundry', 'custom']
export const PROJECT_STYLES = ['modern', 'classic', 'coastal', 'industrial']

export function useContent() {
  return {
    site,
    services,
    projects,
    materials,
    templates,
    testimonials,
    kitchenHero,
    getService: (slug) => services.find((s) => s.slug === slug) || null,
    getProject: (slug) => projects.find((p) => p.slug === slug) || null,
    getMaterial: (id) => materialById.get(id) || null,
    getMaterials: (ids = []) => ids.map((id) => materialById.get(id)).filter(Boolean),
    getTemplate: (id) => templates.find((t) => t.id === id) || null,
    featuredProjects: (limit = 3) => projects.filter((p) => p.featured).slice(0, limit),
    projectsForService: (slug) => projects.filter((p) => p.relatedService === slug),
  }
}
