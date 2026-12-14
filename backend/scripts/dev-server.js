process.env.NODE_ENV = 'development';
process.env.TRUST_PROXY ??= '0';
process.env.CORS_ORIGIN ??= '*';
process.env.WEB_APP_URL ??= 'http://localhost:8081';
process.env.APP_BASE_URL ??= `http://localhost:${process.env.PORT || 4000}`;
process.env.MAIL_DRIVER ??= 'log';
process.env.SEED_DEMO ??= 'false';

await import('../src/server.js');
