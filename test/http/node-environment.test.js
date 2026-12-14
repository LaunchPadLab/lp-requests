/**
 * @jest-environment node
 */
import mockFetch from '../support/mock-fetch'
import { http } from '../../src'

beforeEach(() => mockFetch.mockClear())

test('http defaults protocol-relative URLs to https outside the browser', async () => {
  await http('//example.com/success', { method: 'GET' })
  expect(mockFetch.mock.calls[0][0]).toEqual('https://example.com/success')
})

test('http leaves absolute URLs alone outside the browser', async () => {
  await http('http://example.com/success', { method: 'GET' })
  expect(mockFetch.mock.calls[0][0]).toEqual('http://example.com/success')
})
