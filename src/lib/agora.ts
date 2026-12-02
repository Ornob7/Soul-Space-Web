"use client";

import {
  IAgoraRTCClient,
  ILocalAudioTrack,
  ILocalVideoTrack,
} from "agora-rtc-sdk-ng";

let client: IAgoraRTCClient;
let localAudioTrack: ILocalAudioTrack;
let localVideoTrack: ILocalVideoTrack;

let onRemoteVideoChange: ((on: boolean) => void) | null = null;

export const registerRemoteVideoListener = (cb: (on: boolean) => void) => {
  onRemoteVideoChange = cb;
};

export const joinAgora = async (
  channelName: string,
  token: string,
  type: "audio" | "video",
  /** Sent by the server (admin panel → Integrations); env is the fallback. */
  appId?: string
) => {
  const AgoraRTC = (await import("agora-rtc-sdk-ng")).default;

  client = AgoraRTC.createClient({ mode: "rtc", codec: "vp8" });

  const uid = 0; // MUST MATCH TOKEN UID
  await client.join(
    appId || process.env.NEXT_PUBLIC_AGORA_APP_ID!,
    channelName,
    token,
    uid
  );

  /* 🎤 AUDIO (always enabled) */
  localAudioTrack = await AgoraRTC.createMicrophoneAudioTrack({
    encoderConfig: "high_quality",
  });

  /* 🎥 VIDEO (ONLY for video calls) */
  if (type === "video") {
    localVideoTrack = await AgoraRTC.createCameraVideoTrack({
      encoderConfig: {
        width: 1920,
        height: 1080,
        frameRate: 30,
        bitrateMin: 3000,
        bitrateMax: 6000,
      },
    });

    await client.publish([localAudioTrack, localVideoTrack]);

    // Local preview
    localVideoTrack.play("local-video");
  } else {
    // 🔊 Audio-only publish
    await client.publish([localAudioTrack]);
  }

  /* 👥 REMOTE USERS */
  client.on("user-published", async (user, mediaType) => {
    await client.subscribe(user, mediaType);

    if (mediaType === "video" && type === "video") {
      onRemoteVideoChange?.(true);
      user.videoTrack?.play("remote-video");
    }

    if (mediaType === "audio") {
      user.audioTrack?.play();
    }
  });

  client.on("user-unpublished", (_, mediaType) => {
    if (mediaType === "video") {
      onRemoteVideoChange?.(false);
    }
  });
};

export const leaveAgora = async () => {
  localAudioTrack?.stop();
  localAudioTrack?.close();

  localVideoTrack?.stop();
  localVideoTrack?.close();

  await client?.leave();
};

export const toggleMic = async (enabled: boolean) => {
  await localAudioTrack?.setEnabled(enabled);
};

export const toggleCamera = async (enabled: boolean) => {
  await localVideoTrack?.setEnabled(enabled);
};
