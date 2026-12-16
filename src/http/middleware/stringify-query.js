// Matches query-string@7's default `stringify`: strict encoding, sorted keys,
// `undefined` omitted, `null` as a bare key, arrays as repeated keys (a=1&a=2)

// encodeURIComponent plus !'()*, per RFC 3986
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
