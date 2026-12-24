import React, { useEffect, useState } from "react";
import { init } from "./dux/sdk/thunks";
import PubSub from "./pubsub";
import { SendbirdLiveContext } from "./sendbirdLiveContext";
import useSendbirdStateContext from "@sendbird/uikit-react/useSendbirdStateContext";

interface SendbirdLiveInternalProps {
  userId: string;
  appId: string;
  accessToken?: string;
  signOut: () => void;
  onSignInFailed?: () => void;
  customApiHost?: string;
  customWebSocketHost?: string;
  children?: React.ReactNode;
  theme?: Record<string, string>;
  colorSet?: Record<string, string>;
  stringSet?: Record<string, string | ((...args: any) => string)>;
  imageSet?: Record<string, string>;
  fontSet?: Record<string, string>;
}

export default function SendbirdLiveInternal(props: SendbirdLiveInternalProps) {
  const {
    userId,
    appId,
    accessToken,
    signOut,
    onSignInFailed,
    customApiHost,
    customWebSocketHost,
    children,
    theme,
    colorSet,
    stringSet,
    imageSet,
    fontSet,
  } = props;

  const [initialized, setInitialized] = useState<boolean>(false);
  const [pubSub, setPubSub] = useState<PubSub>();

  const globalStore = useSendbirdStateContext();
  const sdk = globalStore?.stores?.sdkStore?.sdk;
  const sdkInit = globalStore?.stores?.sdkStore?.initialized;
  const sdkError = globalStore?.stores?.sdkStore?.error;

  useEffect(() => {
    // Goes back to the sign-in form when UIKit can't connect, for example because the access token is wrong.
    if (sdkError) onSignInFailed?.();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sdkError]);

  useEffect(() => {
    // init
    const doInit = async () => {
      if (!sdkInit) return;

      try {
        await init({
          userId,
          appId,
          accessToken,
          chatInstance: sdk,
        });
      } catch {
        onSignInFailed?.();
        return;
      }

      setPubSub(new PubSub());

      setInitialized(true);
    }

    doInit();
    // `sdkInit` already gates initialization. Adding `sdk` would re-run `init()` whenever the SDK
    // instance identity changes, which is not intended.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userId, appId, accessToken, sdkInit])

  return (
    <SendbirdLiveContext.Provider value={{
      userId,
      appId,
      accessToken,
      signOut,
      customApiHost,
      customWebSocketHost,
      children,
      theme,
      colorSet,
      // @ts-ignore
      stringSet,
      imageSet,
      fontSet,
      pubSub,
    }}>
      {
        !initialized
          ? <div />
          : children
      }
    </SendbirdLiveContext.Provider>
  )
}