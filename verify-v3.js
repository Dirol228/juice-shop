async function test() {
  const r = await fetch('http://127.0.0.1:3000/rest/user/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      email: 'bjoern.kimminich@gmail.com',
      password: 'bW9jLmxpYW1nQGhjaW5pbW1pay5ucmVvamI='
    })
  })
  console.log('Status:', r.status)
  if (r.status === 401) {
    console.log('PASS: predictable password no longer works')
  } else {
    console.log('FAIL: predictable password still works, status was', r.status)
  }
}
test()