const http = require('http');

const data = JSON.stringify({
    fullname: "Webhook User",
    collegeId: "1602-23-733-999",
    branch: "CSE",
    email: "webhook@test.com",
    mobile: "1234567890",
    skill: "Node",
    password: "webhook123"
});

const options = {
    hostname: 'localhost',
    port: 5001,
    path: '/api/webhook/register',
    method: 'POST',
    headers: {
        'Content-Type': 'application/json',
        'Content-Length': data.length
    }
};

const req = http.request(options, (res) => {
    console.log(`STATUS: ${res.statusCode}`);
    res.setEncoding('utf8');
    res.on('data', (chunk) => {
        console.log(`BODY: ${chunk}`);
    });
    res.on('end', () => {
        console.log('No more data in response.');
    });
});

req.on('error', (e) => {
    console.error(`problem with request: ${e.message}`);
});

// Write data to request body
req.write(data);
req.end();
