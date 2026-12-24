import App from "./components/app";
import { useState } from 'react'
import logo from './assets/png/logo.png';
import logoB from './assets/png/logo-b.png';

import './App.scss';

function SampleApp() {
  const [appId, setAppId] = useState('')
  const [userId, setUserId] = useState('')
  const [accessToken, setAccessToken] = useState('')
  const [hasSession, setHasSession] = useState(false)
  const [error, setError] = useState('')

  // The access token stays only in memory. Don't save it in code, files, URLs, or browser storage.
  const signIn = () => {
    if (!appId.trim() || !userId.trim() || !accessToken.trim()) {
      setError('Enter an application ID, a user ID, and an access token.')
      return
    }
    setError('')
    setHasSession(true)
  }
  const signOut = () => {
    setAccessToken('')
    setHasSession(false)
  }

  return (
    <div className="App">
      {
        hasSession ?
          <App
            appId={appId.trim()}
            userId={userId.trim()}
            nickname={userId.trim()}
            accessToken={accessToken.trim()}
            signOut={signOut}
            onSignInFailed={() => {
              signOut()
              setError('Failed to sign in. Check the application ID, user ID, and access token.')
            }}
          /> :
          <div className="login-panel">
            <img src={logo} alt="Sendbird" className="logo" />
            <div className='login-form'>
              <div className='section'>Application ID</div>
              <input type='text' className='input'
                     placeholder='Application ID'
                     value={appId}
                     onChange={(event) => setAppId(event.target.value)} />
              <div className='section'>User ID</div>
              <input type='text' className='input'
                     placeholder='User ID'
                     value={userId}
                     onChange={(event) => setUserId(event.target.value)} />
              <div className='section'>Access token</div>
              <input type='password' className='input'
                     placeholder='Access token'
                     autoComplete='off'
                     value={accessToken}
                     onChange={(event) => setAccessToken(event.target.value)} />
              <input type='button' className='submit' value='Sign in'
                     onClick={signIn}/>
              {error && <div className='error' role='alert'>{error}</div>}
            </div>
            <img src={logoB} alt="" className="logo-horizontal" />
          </div>
      }
    </div>
  )
}

export default SampleApp
