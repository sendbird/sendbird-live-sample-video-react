# [Sendbird Live](https://sendbird.com/docs/live) Video Sample for React

[![Platform](https://img.shields.io/badge/Framework-React-orange.svg)](https://github.com/sendbird/sendbird-live-sample-audio-react)
[![Language](https://img.shields.io/badge/Language-TypeScript-orange.svg)](https://github.com/sendbird/sendbird-live-sample-audio-react)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

This repository provides a working sample of multiple host video live events using Sendbird Live SDK.

To learn more about Sendbird Live, please visit our [docs page](https://sendbird.com/docs/live/sdk/v1/javascript/getting-started/start-your-first-live).

## Allow the sample to connect
New Sendbird applications block the following by default. This sample needs them, so turn them on in a **test application**.

In the [Sendbird Dashboard](https://dashboard.sendbird.com), select your application, go to **Settings > Application > Security**, and change:

1. **Access token permission**: select **Read & Write**, so you can sign in without an access token.
2. **Access control list**: turn on **Allow retrieving user list**, so you can search for hosts when you create a live event.

Select **Save** in each section.

A user who has been issued a token always needs it, so to sign in without a token, use a user ID that has none.

> **Warning**: With these settings, anyone who has your application ID can log in as any user who has no token, and can list your users. Don't use them in production. Select **Deny login**, turn off **Allow retrieving user list**, and authenticate users with a token.

## Available Scripts

In the project directory, you can run:

### `npm start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

The page will reload when you make changes.\
You may also see any lint errors in the console.

### `npm test`

Launches the test runner in the interactive watch mode.\
See the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

### `npm run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can't go back!**

If you aren't satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you're on your own.

You don't have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn't feel obligated to use this feature. However we understand that this tool wouldn't be useful if you couldn't customize it when you are ready for it.
