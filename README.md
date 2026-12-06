# Beautimage

Check out the project [here](https://swkeever.github.io/beautimage).

## Introduction

Use Node.js 22.22.2+ (22.x), 24.15+ (24.x), or 26+, then run `npm ci` and `npm start`. Run `npm test` for the Vitest suite and `npm run build` for the GitHub Pages bundle in `build/`.

## Setup

### API

You will need to visit [Unsplash Developers](https://unsplash.com/developers) and create a free app in order to get an API access key. Put it in a file named `.env` in the project root directory as shown below. Do not put the Unsplash secret in this client app. Only the public access key is bundled into the browser code.

```
REACT_APP_ACCESS_KEY=<access_key>
```

## Important

Because I'm doing this project just for fun, I'm using the Unsplash API in demo mode and [rate limiting](https://unsplash.com/documentation#rate-limiting) is enforced.

 Therefore if you do too many searches using the app, you may get an error saying you received a [403 forbidden status code](https://en.wikipedia.org/wiki/HTTP_403). This means that you exceeded the rate limit.

## Licence

MIT
