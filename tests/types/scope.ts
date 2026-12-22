// Type checks for the public Scope filtering methods.
// This file is only compiled by `tsc --noEmit` (lint:ts); it has no runtime assertions.
import nock from '../../index.ts'

nock('https://example.test')
  .filteringRequestBody((body: string) => body.replace(/secret/, 'x'))
  .post('/thing')
  .reply(200)

nock('https://example.test').filteringPath(/id=\d+/, 'id=1').get('/thing').reply(200)

nock('https://example.test')
  .filteringPath((path: string) => path.replace('/a', '/b'))
  .get('/thing')
  .reply(200)
