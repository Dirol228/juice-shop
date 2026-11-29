async function test() {
  const statuses = []
  for (let i = 0; i < 15; i++) {
    const r = await fetch('http://127.0.0.1:3000/rest/user/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'test-hash@example.test', password: 'wrong' + i })
    })
    statuses.push(r.status)
  }
  console.log('Статусы по порядку:', statuses.join(', '))
  if (statuses.includes(429)) {
    console.log('PASS: rate limiting is active (429 Too Many Requests seen)')
  } else {
    console.log('FAIL: no rate limiting detected after 15 attempts')
  }
}
test()