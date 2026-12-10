import stringifyQuery from '../../src/http/middleware/stringify-query'

// Expected values match the output of query-string@7's `stringify`,
// which this function replaces.
test.each([
  [null, ''],
  [undefined, ''],
  [{}, ''],
  [{ foo: 'bar' }, 'foo=bar'],
  [{ b: 1, a: 2, C: 3 }, 'C=3&a=2&b=1'],
  [{ a: undefined, b: null, c: '', d: 0, e: false }, 'b&c=&d=0&e=false'],
  [{ arr: [1, 2, 3] }, 'arr=1&arr=2&arr=3'],
  [{ arr: [] }, ''],
  [{ arr: [null, undefined, '', 'x'] }, 'arr&arr=&arr=x'],
  [
    { 'sp ace': "it's (a) *test*!", amp: 'a&b=c?d#e/f+g%h' },
    'amp=a%26b%3Dc%3Fd%23e%2Ff%2Bg%25h&sp%20ace=it%27s%20%28a%29%20%2Atest%2A%21',
  ],
  [{ u: 'ünïcödé' }, 'u=%C3%BCn%C3%AFc%C3%B6d%C3%A9'],
])('stringifyQuery(%p) returns %p', (input, expected) => {
  expect(stringifyQuery(input)).toEqual(expected)
})
