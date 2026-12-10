// Serializes an object into a query string.
// Mirrors the default behavior of query-string@7's `stringify`
// (strict encoding, sorted keys, arrayFormat: 'none'):
// - `undefined` values are omitted
// - `null` values are rendered as a bare key (`foo`)
// - arrays are rendered as repeated keys (`foo=1&foo=2`)

// Like encodeURIComponent, but also encodes !'()* per RFC 3986
function strictEncode (value) {
  return encodeURIComponent(value).replace(
    /[!'()*]/g,
    (char) => `%${char.charCodeAt(0).toString(16).toUpperCase()}`
  )
}

function encodePair (key, value) {
  if (value === undefined) return []
  if (value === null) return [strictEncode(key)]
  return [strictEncode(key) + '=' + strictEncode(value)]
}

function stringifyQuery (object) {
  if (!object) return ''
  return Object.keys(object)
    .sort()
    .map((key) => {
      const value = object[key]
      const pairs = Array.isArray(value)
        ? value.flatMap((item) => encodePair(key, item))
        : encodePair(key, value)
      return pairs.join('&')
    })
    .filter((pair) => pair.length > 0)
    .join('&')
}

export default stringifyQuery
