import * as prismic from '@prismicio/client'
import { asHTML } from '@prismicio/helpers'

const entrypoint = 'https://johanna.cdn.prismic.io/api/v2'

/**
 * The project's Prismic repository name.
 */
export const repositoryName = prismic.getRepositoryName(entrypoint)

// Update the routes array to match your project's route structure
/** @type {prismic.ClientConfig['routes']} **/
const routes = [
  {
    type: 'homepage',
    path: '/',
  },
  {
    type: 'page',
    path: '/:uid',
  },
  {
    type: 'project',
    path: '/projects/:uid',
  },
  {
    type: 'page_portraits',
    path: '/portraits',
  },
  {
    type: 'projects_page',
    path: '/projects',
  },
]

/**
 * A Prismic client for the project's repository. The client is used to query
 * content from the Prismic API.
 */
export const prismicClient = prismic.createClient(entrypoint, {
  routes,
})

/**
 * Converts a Prismic Rich Text field into an HTML string with custom rendering for images.
 */
export function asRichTextHTML(content: prismic.RichTextField) {
  return asHTML(content, null, {
    image(payload) {
      const imgUrl = payload.node.url
      const imgTag = `
      <img
        src="${imgUrl}"
        alt="${payload.node.alt || ''}"
        width="${payload.node.dimensions.width || 800}"
        height="${payload.node.dimensions?.height || 600}"
        loading="lazy"
      />`

      let output = imgTag

      output = `
      <a
        data-gallery-anchor
        data-pswp-width="${payload.node.dimensions.width || 800}"
        data-pswp-height="${payload.node.dimensions?.height || 600}"
        href="${payload.node.linkTo?.url ?? imgUrl}"
      >
        ${imgTag}
      </a>`

      return `<p>${output}</p>`
    },
  })
}

/**
 * Removes the "auto" parameter from a Prismic photo URL to prevent automatic compression.
 *
 * @see https://prismic.io/docs/fields/image
 * @see https://docs.imgix.com/en-US/apis/rendering/automatic
 */
export function fullPhotoUrl(urlPath: string) {
  const url = new URL(urlPath)
  url.searchParams.delete('auto')
  return url.toString()
}

/**
 * Removes the "auto" parameter from a Prismic photo URL
 *
 * @note tried adding `auto=format&cs=origin` but it affects the colors slightly.
 * No no for a photographer.
 */
export function thumbnailPhotoUrl(urlPath: string) {
  const url = new URL(urlPath)
  url.searchParams.delete('auto')

  return url.toString()
}
