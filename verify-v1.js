async function test() {
  const r = await fetch('http://127.0.0.1:3000/rest/user/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: "' OR 1=1--", password: 'x' })
  })
  console.log('Status:', r.status)
  if (r.status === 401) {
    console.log('PASS: SQL injection blocked')
  } else {
    console.log('FAIL: SQL injection succeeded, status was', r.status)
  }
}
test()