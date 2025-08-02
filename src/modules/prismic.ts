import * as prismic from '@prismicio/client'

const entrypoint = 'https://johanna.cdn.prismic.io/api/v2'

/**
 * The project's Prismic repository name.
 */
export const repositoryName = prismic.getRepositoryName(entrypoint)

// Update the routes array to match your project's route structure
/** @type {prismic.ClientConfig['routes']} **/
const routes = [
  {
    type: 'page',
    path: '/:uid',
  },
]

/**
 * A Prismic client for the project's repository. The client is used to query
 * content from the Prismic API.
 */
const client = prismic.createClient(entrypoint, {
  routes,
})

export async function getAllPages() {
  return await client.getAllByType('page')
}

export function getHomepage() {
  return client.getSingle('homepage')
}
