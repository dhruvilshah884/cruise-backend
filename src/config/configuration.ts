export default () => ({
  port: parseInt(process.env.PORT as string, 10) || 3000,
  jwt: {
    secret: process.env.JWT_SECRET || 'secret',
    expiresIn: '1d',
  },
  google: {
    clientID: process.env.GOOGLE_CLIENT_ID || 'dummy-client-id',
    clientSecret: process.env.GOOGLE_CLIENT_SECRET || 'dummy-client-secret',
    callbackURL: process.env.GOOGLE_CALLBACK_URL || 'http://localhost:3000/auth/google/callback',
  },
  instagram: {
    clientID: process.env.INSTAGRAM_CLIENT_ID || 'dummy-client-id',
    clientSecret: process.env.INSTAGRAM_CLIENT_SECRET || 'dummy-client-secret',
    callbackURL: process.env.INSTAGRAM_CALLBACK_URL || 'http://localhost:3000/auth/instagram/callback',
  },
});