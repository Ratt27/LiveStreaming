import React, { useRef, useState, useEffect } from "react";

/* -------------------- Utils -------------------- */
function getUrlParams(url) {
  try {
    const parsed = new URL(
      url,
      typeof window !== "undefined" ? window.location.href : undefined
    );
    return Object.fromEntries(parsed.searchParams.entries());
  } catch {
    const urlstr = ("" + url).split("?")[1] || "";
    return Object.fromEntries(new URLSearchParams(urlstr).entries());
  }
}

/* ---------------- Token Generator (Client-side test only) ---------------- */
async function tryGenerateKitTokenClient(
  appID,
  serverSecret,
  roomID,
  userID,
  username
) {
  if (typeof window?.ZegoUIKitPrebuilt === "undefined") {
    throw new Error("ZegoUIKitPrebuilt not available globally");
  }
  if (!serverSecret) {
    throw new Error("Server Secret missing");
  }

  try {
    return window.ZegoUIKitPrebuilt.generateKitTokenForTest(
      appID,
      serverSecret,
      roomID,
      userID,
      username
    );
  } catch (error) {
    throw new Error(
      "generateKitTokenForTest failed: " + error.message
    );
  }
}

/* -------------------- App -------------------- */
const App = () => {
  const containerRef = useRef(null);
  const [status, setStatus] = useState("initializing");

  useEffect(() => {
    if (window._ZegoUIKitPrebuiltInitialized) {
      console.warn("Zego already initialized on this page");
      setStatus("already-initialized");
      return;
    }
    window._ZegoUIKitPrebuiltInitialized = true;

    let zpInstance = null;

    (async () => {
      try {
        const rawAppID = import.meta.env?.VITE_APP_ID;
        const rawServerSecret = import.meta.env?.VITE_SERVER_SECRET;
        const appID = rawAppID ? Number(rawAppID) : NaN;
        const serverSecret = rawServerSecret;

        if (!Number.isFinite(appID)) {
          console.error("Invalid VITE_APP_ID:", rawAppID);
          setStatus("missing-app-id");
          return;
        }

        if (typeof window?.ZegoUIKitPrebuilt === "undefined") {
          console.error(
            "ZegoUIKitPrebuilt SDK not loaded. Add script in index.html"
          );
          setStatus("sdk-missing");
          return;
        }

        /* -------- URL Params -------- */
        const params = getUrlParams(window.location.href);
        const roomID =
          params.roomID || String(Math.floor(Math.random() * 10000));
        const userID =
          params.userID || String(Math.floor(Math.random() * 10000));
        const username = params.username || "user_" + userID;

        const roleParam = (params.role || "Host").toString();
        const role =
          roleParam === "Host"
            ? window.ZegoUIKitPrebuilt.Host
            : window.ZegoUIKitPrebuilt.Audience;

        /* -------- Get Kit Token -------- */
        let kitToken = null;

        try {
          setStatus("fetching-kit-token");
          const resp = await fetch(
            `/api/kit-token?roomID=${encodeURIComponent(
              roomID
            )}&userID=${encodeURIComponent(
              userID
            )}&username=${encodeURIComponent(username)}`
          );

          if (resp.ok) {
            const json = await resp.json();
            if (json?.kitToken) {
              kitToken = json.kitToken;
            }
          }
        } catch (error) {
          console.warn("API token fetch failed:", error);
        }

        if (!kitToken) {
          if (serverSecret) {
            setStatus("generating-kit-token");
            kitToken = await tryGenerateKitTokenClient(
              appID,
              serverSecret,
              roomID,
              userID,
              username
            );
          } else {
            console.error("No server secret available");
            setStatus("no-token-available");
            return;
          }
        }

        if (!kitToken) {
          console.error("Kit token generation failed");
          setStatus("no-kit-token");
          return;
        }

        /* -------- Create Instance -------- */
        setStatus("creating-instance");
        zpInstance = window.ZegoUIKitPrebuilt.create(kitToken);
        window._ZegoUIKitPrebuiltInstance = zpInstance;

        if (!zpInstance || typeof zpInstance.joinRoom !== "function") {
          console.error("Invalid Zego instance:", zpInstance);
          setStatus("invalid-instance");
          return;
        }

        /* -------- Host Config -------- */
        const hostConfig = {
          turnOnCameraWhenJoining: true,
          showMyCameraToggleButton: true,
          showAudioVideoSettingsButton: true,
          showScreenSharingButton: true,
          showTextChat: true,
          showUserList: true,
        };

        /* -------- Join Options -------- */
        const joinOpts = {
          container:
            containerRef.current ||
            document.querySelector("#zego-root") ||
            document.body,
          scenario: {
            mode: window.ZegoUIKitPrebuilt.LiveStreaming,
            config: { role },
          },
          sharedLinks: [
            {
              name: "Join as audience",
              url:
                window.location.protocol +
                "//" +
                window.location.host +
                window.location.pathname +
                "?roomID=" +
                encodeURIComponent(roomID) +
                "&role=Audience",
            },
          ],
          ...(role === window.ZegoUIKitPrebuilt.Host ? hostConfig : {}),
        };

        /* -------- Join Room -------- */
        setStatus("joining-room");
        await zpInstance.joinRoom(joinOpts);
        setStatus("joined");

        console.log("Joined room successfully");

        if (
          containerRef.current &&
          containerRef.current.requestFullscreen
        ) {
          containerRef.current.requestFullscreen().catch((err) => {
            console.warn("Fullscreen request failed:", err);
          });
        }
      } catch (error) {
        console.error("Unexpected Zego error:", error);
        setStatus("unexpected-error");
      }
    })();

    /* -------- Cleanup -------- */
    return () => {
      try {
        const inst =
          zpInstance || window._ZegoUIKitPrebuiltInstance;
        if (inst && typeof inst.destroy === "function") {
          inst.destroy();
        }
      } catch (cleanupErr) {
        console.warn("Zego cleanup error:", cleanupErr);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      id="zego-root"
      style={{ width: "100vw", height: "100vh" }}
    />
  );
};

export default App;
