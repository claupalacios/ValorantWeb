export const environment = {
  production: false,
  testing: typeof window !== 'undefined' && (window as any).TESTING === true,
  auth0: {
    domain: 'dev-0z42ubkd1isw7hk4.us.auth0.com',
    clientId: 'dUwrg70B8vsozloCiqVZVxb23ldT55uk',
    authorizationParams: {
      audience: 'https://dev-0z42ubkd1isw7hk4.us.auth0.com/api/v2/',
      redirect_uri: window.location.origin
    }
  },
  apiUrl: 'https://localhost:7049/api'
};
