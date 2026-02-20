"use client";
import React, { useRef, useState, useCallback } from 'react';
import Webcam from 'react-webcam';
import { Camera, RefreshCw, UploadCloud, AlertCircle } from 'lucide-react';

const WebcamCapture = ({ onCapture, label = "Capture", mode = "entry" }) => {
    const webcamRef = useRef(null);
    const [imgSrc, setImgSrc] = useState(null);
    const [loading, setLoading] = useState(false);
    const [cameraReady, setCameraReady] = useState(false);

    const capture = useCallback(() => {
        const imageSrc = webcamRef.current.getScreenshot();
        setImgSrc(imageSrc);
    }, [webcamRef]);

    const retake = () => setImgSrc(null);

    const submit = async () => {
        if (!imgSrc) return;
        setLoading(true);
        const res = await fetch(imgSrc);
        const blob = await res.blob();
        const file = new File([blob], "capture.jpg", { type: "image/jpeg" });
        await onCapture(file);
        setLoading(false);
        setImgSrc(null);
    };

    return (
        <div className="flex flex-col items-center gap-5 animate-fade-in">
            {/* Camera Preview */}
            <div className="relative w-[480px] h-[360px] rounded-2xl overflow-hidden bg-slate-900 border-2 border-slate-800 shadow-2xl shadow-slate-900/30 group">
                {imgSrc ? (
                    <img src={imgSrc} alt="Captured" className="w-full h-full object-cover" />
                ) : (
                    <>
                        {!cameraReady && (
                            <div className="absolute inset-0 flex flex-col items-center justify-center text-slate-600">
                                <div className="animate-pulse flex flex-col items-center">
                                    <Camera size={40} className="mb-3 opacity-40" />
                                    <p className="text-sm">Accessing Camera...</p>
                                </div>
                            </div>
                        )}
                        <Webcam
                            audio={false}
                            ref={webcamRef}
                            screenshotFormat="image/jpeg"
                            videoConstraints={{ width: 1280, height: 720, facingMode: "user" }}
                            className="w-full h-full object-cover transform scale-x-[-1]"
                            onUserMedia={() => setCameraReady(true)}
                            onUserMediaError={() => alert("Camera access denied")}
                        />
                        {/* Face guide overlay */}
                        {cameraReady && (
                            <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                <div className="w-44 h-56 border-2 border-white/30 rounded-full border-dashed"></div>
                            </div>
                        )}
                    </>
                )}

                {/* Camera status indicator */}
                <div className="absolute top-3 left-3">
                    <div className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-semibold ${cameraReady ? 'bg-emerald-500/20 text-emerald-400' : 'bg-red-500/20 text-red-400'}`}>
                        <div className={`w-1.5 h-1.5 rounded-full ${cameraReady ? 'bg-emerald-400 animate-pulse' : 'bg-red-400'}`}></div>
                        {cameraReady ? 'LIVE' : 'OFF'}
                    </div>
                </div>
            </div>

            {/* Controls */}
            <div className="flex gap-3">
                {!imgSrc ? (
                    <button
                        onClick={capture}
                        disabled={!cameraReady}
                        style={{
                            display: 'flex', alignItems: 'center', gap: 8,
                            padding: '14px 32px', borderRadius: 14,
                            fontWeight: 700, fontSize: 14, color: 'white', border: 'none',
                            cursor: cameraReady ? 'pointer' : 'not-allowed',
                            background: !cameraReady ? '#cbd5e1' : (mode === 'entry' ? 'linear-gradient(135deg, #3b82f6, #2563eb)' : 'linear-gradient(135deg, #ef4444, #dc2626)'),
                            boxShadow: cameraReady ? (mode === 'entry' ? '0 6px 20px rgba(37,99,235,0.35)' : '0 6px 20px rgba(220,38,38,0.35)') : 'none',
                            transition: 'all 0.2s ease',
                        }}
                    >
                        <Camera size={18} />
                        Take Photo
                    </button>
                ) : (
                    <>
                        <button onClick={retake} style={{
                            display: 'flex', alignItems: 'center', gap: 8,
                            padding: '12px 20px', borderRadius: 12,
                            fontWeight: 600, fontSize: 14,
                            background: '#f1f5f9', color: '#475569', border: '1px solid #e2e8f0',
                            cursor: 'pointer', transition: 'all 0.2s ease',
                        }}>
                            <RefreshCw size={16} /> Retake
                        </button>
                        <button
                            onClick={submit}
                            disabled={loading}
                            style={{
                                display: 'flex', alignItems: 'center', gap: 8,
                                padding: '12px 24px', borderRadius: 12,
                                fontWeight: 700, fontSize: 14, color: 'white', border: 'none',
                                cursor: loading ? 'wait' : 'pointer',
                                background: loading ? '#94a3b8' : (mode === 'entry' ? 'linear-gradient(135deg, #3b82f6, #2563eb)' : 'linear-gradient(135deg, #ef4444, #dc2626)'),
                                boxShadow: loading ? 'none' : (mode === 'entry' ? '0 6px 20px rgba(37,99,235,0.35)' : '0 6px 20px rgba(220,38,38,0.35)'),
                                transition: 'all 0.2s ease',
                            }}
                        >
                            {loading ? (
                                <>
                                    <div className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full"></div>
                                    Processing...
                                </>
                            ) : (
                                <>
                                    <UploadCloud size={16} /> {label}
                                </>
                            )}
                        </button>
                    </>
                )}
            </div>

            <p className="text-slate-400 text-xs flex items-center gap-1.5">
                <AlertCircle size={12} />
                Ensure good lighting and face clearly visible
            </p>
        </div>
    );
};

export default WebcamCapture;
