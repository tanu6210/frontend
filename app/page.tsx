"use client";

import { useEffect, useRef, useState } from "react";
import Script from "next/script";

declare global {
  interface Window {
    FaceMesh: any;
  }
}

export default function Home() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [landmarks, setLandmarks] = useState<any>(null);
  const [status, setStatus] = useState("Initializing...");
  const [studentName, setStudentName] = useState("");
  const [rollNo, setRollNo] = useState("");

  useEffect(() => {
    const start = async () => {
      // ⛔ wait until FaceMesh script is loaded
      if (!videoRef.current || !window.FaceMesh) {
        setTimeout(start, 500);
        return;
      }

      console.log("✅ FaceMesh loaded");

      const stream = await navigator.mediaDevices.getUserMedia({
        video: true,
      });
      videoRef.current.srcObject = stream;

      const faceMesh = new window.FaceMesh({
        locateFile: (file: string) =>
          `https://cdn.jsdelivr.net/npm/@mediapipe/face_mesh/${file}`,
      });

      faceMesh.setOptions({
        maxNumFaces: 1,
        minDetectionConfidence: 0.7,
        minTrackingConfidence: 0.7,
      });

      faceMesh.onResults((results: any) => {
        if (results.multiFaceLandmarks?.length) {
          console.log("🟢 Face detected");
          setLandmarks(results.multiFaceLandmarks[0]);
          setStatus("Face detected");
        } else {
          setStatus("No face detected");
        }
      });

      const detect = async () => {
        if (videoRef.current) {
          await faceMesh.send({ image: videoRef.current });
        }
        requestAnimationFrame(detect);
      };

      detect();
    };

    start();
  }, []);

  const saveFace = async () => {
  console.log("👉 Frontend landmarks:", landmarks);
  console.log("👉 Is array:", Array.isArray(landmarks));
  console.log("👉 First landmark:", landmarks && landmarks[0]);

  if (!landmarks) {
    alert("No face detected");
    return;
  }
  if (!studentName || !rollNo) {
  alert("Please enter student name and roll number");
  return;
}

  const res = await fetch("http://localhost:5000/save-face", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
  name: studentName,
  rollNo: rollNo,
  landmarks: landmarks,
}),

  });

  // 🔽 THIS PART IS ADDED (as you asked)
  const data = await res.json();

  if (data.alreadyExists) {
    alert("⚠️ Face already registered");
  } else {
    alert("✅ New face registered");
  }
};


  return (
    <main style={{ padding: 20 }}>
      {/* 🔥 MediaPipe Scripts */}
      <Script
        src="https://cdn.jsdelivr.net/npm/@mediapipe/face_mesh/face_mesh.js"
        strategy="beforeInteractive"
      />

      <h2>Face Storage Functional Test</h2>
      <div style={{ marginBottom: 10 }}>
        <input
            type="text"
            placeholder="Student Name"
            value={studentName}
            onChange={(e) => setStudentName(e.target.value)}
            style={{ marginRight: 10, padding: 5 }}
        />

        <input
          type="text"
          placeholder="Roll Number"
          value={rollNo}
          onChange={(e) => setRollNo(e.target.value)}
          style={{ padding: 5 }}
        />
      </div>


      <video
        ref={videoRef}
        autoPlay
        playsInline
        muted
        style={{ width: 640, height: 480, border: "1px solid black" }}
      />

      <p>Status: {status}</p>

      <button onClick={saveFace}>Register Face</button>
    </main>
  );
}
