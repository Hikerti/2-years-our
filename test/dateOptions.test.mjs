import assert from 'node:assert/strict'
import test from 'node:test'
import {
  TELEGRAM_USERNAME,
  buildTelegramUrl,
  dateOptions,
} from '../src/dateOptions.js'

test('every date option builds a Telegram draft for Roman', () => {
  assert.equal(TELEGRAM_USERNAME, 'RAnikaev')
  assert.equal(dateOptions.length, 2)

  for (const option of dateOptions) {
    const url = new URL(buildTelegramUrl(option.telegramMessage))

    assert.equal(url.hostname, 't.me')
    assert.equal(url.pathname, `/${TELEGRAM_USERNAME}`)
    assert.equal(url.searchParams.get('text'), option.telegramMessage)
  }
})
