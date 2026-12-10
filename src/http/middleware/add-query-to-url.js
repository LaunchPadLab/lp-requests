import stringifyQuery from './stringify-query'
import { decamelizeKeys } from 'humps'

// Adds a query string to the url if a 'query' option is provided

function addQueryToUrl ({ query, decamelizeQuery=true, url }) {
  if (!query) return
  const transformedQuery = decamelizeQuery ? decamelizeKeys(query) : query
  return {
    url: url + '?' + stringifyQuery(transformedQuery)
  }
}

export default addQueryToUrl