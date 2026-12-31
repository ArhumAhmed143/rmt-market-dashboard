import http from 'http';

const testEndpoint = (url, options = {}) => {
  return new Promise((resolve, reject) => {
    const req = http.request(url, options, (res) => {
      let body = '';
      res.on('data', (chunk) => (body += chunk));
      res.on('end', () => {
        try {
          const parsed = JSON.parse(body);
          resolve({ status: res.statusCode, body: parsed });
        } catch {
          resolve({ status: res.statusCode, body });
        }
      });
    });
    req.on('error', reject);
    if (options.body) {
      req.write(options.body);
    }
    req.end();
  });
};

async function runTests() {
  console.log('--- Starting Automated E2E Verification ---');
  let passed = 0;
  let failed = 0;

  const check = (name, condition) => {
    if (condition) {
      console.log(`[PASS] ${name}`);
      passed++;
    } else {
      console.error(`[FAIL] ${name}`);
      failed++;
    }
  };

  try {
    // 1. Health check
    const health = await testEndpoint('http://localhost:5000/api/health');
    check('Health check returns 200 OK', health.status === 200 && health.body.status === 'ok');

    // 2. Market Overview
    const overview = await testEndpoint('http://localhost:5000/api/market/overview');
    check('Market Overview returns 200 OK', overview.status === 200 && overview.body.success);
    check('Total market size is $700M', overview.body.data.total_market_size_usd === 700000000);
    check('Import dependency is >90%', overview.body.data.import_dependency === '>90%');
    check('Top supplier is China', overview.body.data.top_supplier === 'China');

    // 3. Import Categories
    const categories = await testEndpoint('http://localhost:5000/api/market/categories');
    check('Import Categories returns 200 OK', categories.status === 200 && categories.body.success);
    check('Has 6 categories', categories.body.data.length === 6);
    const sumShare = categories.body.data.reduce((acc, cur) => acc + cur.share, 0);
    check('Categories sum to 100%', Math.round(sumShare) === 100);

    // 4. Top Suppliers
    const suppliers = await testEndpoint('http://localhost:5000/api/market/suppliers');
    check('Top Suppliers returns 200 OK', suppliers.status === 200 && suppliers.body.success);
    check('Has 5 top suppliers', suppliers.body.data.length === 5);
    check('Rank 1 supplier is China with 40.7% share', suppliers.body.data[0].country === 'China' && suppliers.body.data[0].share === 40.7);

    // 5. DRAP Regulatory
    const drap = await testEndpoint('http://localhost:5000/api/regulatory/drap');
    check('DRAP Regulatory returns 200 OK', drap.status === 200 && drap.body.success);
    check('DRAP classes are A, B, C, D', drap.body.data.classification.length === 4);
    check('Has 17 reference countries', drap.body.data.reference_countries.length === 17);

    // 6. Submit Inquiry (POST /api/inquiries)
    const testInquiryData = JSON.stringify({
      name: 'Dr. Arthur Pendelton',
      email: 'arthur.p@boston-cardio.com',
      company: 'Boston Cardio Tech LLC',
      country: 'United States',
      interest: 'regulatory_advisory',
      requirement: 'Inquiring regarding DRAP Class C stent registration and local Authorized Representative representation under Medical Devices Rules 2017.',
    });

    const inquiryRes = await testEndpoint('http://localhost:5000/api/inquiries', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(testInquiryData),
      },
      body: testInquiryData,
    });
    check('Inquiry creation returns 201 Created', inquiryRes.status === 201 && inquiryRes.body.success);
    check('Inquiry response includes emailSent boolean status', typeof inquiryRes.body.emailSent === 'boolean');
    check('Inquiry response includes inquiryId', Boolean(inquiryRes.body.inquiryId));

    // 7. Admin unauthorized query
    const unauthAdmin = await testEndpoint('http://localhost:5000/api/inquiries');
    check('Admin access without passcode returns 401 Unauthorized', unauthAdmin.status === 401);

    // 8. Admin authorized query
    const authAdmin = await testEndpoint('http://localhost:5000/api/inquiries', {
      headers: {
        'x-admin-passcode': 'rmtadmin2026',
      },
    });
    check('Admin access with valid passcode returns 200 OK', authAdmin.status === 200 && authAdmin.body.success);
    const foundSubmitted = authAdmin.body.data.some((i) => i.name === 'Dr. Arthur Pendelton');
    check('Submitted inquiry is present in admin leads query', foundSubmitted);

    // 9. Frontend Vite Server Health Check (if running)
    try {
      const frontendRes = await testEndpoint('http://localhost:5173/');
      check('Frontend dev server responds with 200 OK', frontendRes.status === 200);
    } catch {
      console.log('[SKIP] Frontend dev server (port 5173) is not currently running; skipping frontend probe');
    }

  } catch (err) {
    console.error('Test execution error:', err);
    failed++;
  }

  console.log(`\nResults: ${passed} passed, ${failed} failed`);
  process.exit(failed > 0 ? 1 : 0);
}

runTests();
