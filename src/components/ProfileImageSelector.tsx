import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Camera, Upload, Trash2, Check, RefreshCw, X, Image as ImageIcon, Smile } from 'lucide-react';

interface ProfileImageSelectorProps {
  currentImage?: string;
  initials: string;
  onImageChange: (newImage: string | undefined) => void;
  isEditing: boolean;
}

// Preset modern elegant avatars
const PRESET_AVATARS = [
  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&h=150&q=80',
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80',
  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&h=150&q=80',
  'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&h=150&q=80',
  'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=150&h=150&q=80',
  'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=150&h=150&q=80'
];

export default function ProfileImageSelector({ currentImage, initials, onImageChange, isEditing }: ProfileImageSelectorProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'upload' | 'camera' | 'presets'>('upload');
  
  // Camera state
  const [cameraStream, setCameraStream] = useState<MediaStream | null>(null);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [isCameraLoading, setIsCameraLoading] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  // File drag state
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Clean up camera stream on unmount or tab change
  const stopCamera = () => {
    if (cameraStream) {
      cameraStream.getTracks().forEach(track => track.stop());
      setCameraStream(null);
    }
  };

  useEffect(() => {
    return () => {
      stopCamera();
    };
  }, [cameraStream]);

  const handleStartCamera = async () => {
    setIsCameraLoading(true);
    setCameraError(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { width: 300, height: 300, facingMode: 'user' },
        audio: false
      });
      setCameraStream(stream);
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.play();
      }
    } catch (err: any) {
      console.error("Camera access error:", err);
      setCameraError(
        err.name === 'NotAllowedError' 
          ? "Permission denied. Please grant camera access in your browser." 
          : "Could not access webcam. Please check your connections."
      );
    } finally {
      setIsCameraLoading(false);
    }
  };

  const handleCapturePhoto = () => {
    if (videoRef.current) {
      const video = videoRef.current;
      const canvas = document.createElement('canvas');
      canvas.width = 300;
      canvas.height = 300;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        // Center crop the video feed to a perfect square
        const size = Math.min(video.videoWidth, video.videoHeight);
        const startX = (video.videoWidth - size) / 2;
        const startY = (video.videoHeight - size) / 2;
        
        ctx.drawImage(video, startX, startY, size, size, 0, 0, 300, 300);
        const dataUrl = canvas.toDataURL('image/jpeg', 0.85);
        onImageChange(dataUrl);
        stopCamera();
        setIsOpen(false);
      }
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      processFile(file);
    }
  };

  const processFile = (file: File) => {
    if (!file.type.startsWith('image/')) {
      alert("Please upload an image file.");
      return;
    }
    const reader = new FileReader();
    reader.onload = (event) => {
      if (event.target?.result) {
        onImageChange(event.target.result as string);
        setIsOpen(false);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      processFile(file);
    }
  };

  return (
    <div className="relative flex flex-col items-center">
      {/* Profile Image View / Trigger */}
      <div 
        className={`relative group w-24 h-24 sm:w-28 sm:h-28 rounded-2xl bg-gradient-to-br from-sky-400 to-indigo-600 flex items-center justify-center text-white text-3xl sm:text-4xl font-extrabold shadow-lg shadow-sky-500/15 overflow-hidden transition-all duration-300 ${
          isEditing ? 'cursor-pointer hover:ring-4 hover:ring-sky-100 ring-offset-2' : ''
        }`}
        onClick={() => isEditing && setIsOpen(true)}
      >
        {currentImage ? (
          <img 
            src={currentImage} 
            alt="Profile" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        ) : (
          <span>{initials}</span>
        )}

        {isEditing && (
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex flex-col items-center justify-center transition-all gap-1">
            <Camera className="w-5 h-5 text-white animate-bounce" />
            <span className="text-[10px] text-white font-bold uppercase tracking-wider">Change</span>
          </div>
        )}
      </div>

      {isEditing && currentImage && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            onImageChange(undefined);
          }}
          className="no-print mt-2 flex items-center gap-1 text-red-500 hover:text-red-600 font-bold text-[10px] uppercase tracking-wider bg-red-50 hover:bg-red-100 px-2.5 py-1 rounded-full transition-all cursor-pointer"
          title="Remove Profile Image"
        >
          <Trash2 className="w-3 h-3" /> Remove Image
        </button>
      )}

      {/* POPUP MODAL */}
      <AnimatePresence>
        {isOpen && (
          <div className="no-print fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              className="bg-white rounded-3xl w-full max-w-md shadow-2xl border border-slate-100 overflow-hidden"
            >
              <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
                <h3 className="font-display font-bold text-lg text-slate-800 flex items-center gap-2">
                  <Camera className="w-5 h-5 text-sky-500" />
                  Update Profile Picture
                </h3>
                <button 
                  onClick={() => {
                    stopCamera();
                    setIsOpen(false);
                  }}
                  className="p-1 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition-all cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* TABS SELECTOR */}
              <div className="flex border-b border-slate-100 bg-slate-50/50 p-1">
                <button
                  type="button"
                  onClick={() => {
                    stopCamera();
                    setActiveTab('upload');
                  }}
                  className={`flex-1 py-2.5 text-xs font-bold rounded-xl transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                    activeTab === 'upload' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  <Upload className="w-3.5 h-3.5" />
                  Upload
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setActiveTab('camera');
                    handleStartCamera();
                  }}
                  className={`flex-1 py-2.5 text-xs font-bold rounded-xl transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                    activeTab === 'camera' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  <Camera className="w-3.5 h-3.5" />
                  Live Cam Snap
                </button>
                <button
                  type="button"
                  onClick={() => {
                    stopCamera();
                    setActiveTab('presets');
                  }}
                  className={`flex-1 py-2.5 text-xs font-bold rounded-xl transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                    activeTab === 'presets' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  <Smile className="w-3.5 h-3.5" />
                  Presets
                </button>
              </div>

              {/* TAB CONTENT */}
              <div className="p-6">
                
                {/* UPLOAD TAB */}
                {activeTab === 'upload' && (
                  <div 
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                    className={`border-2 border-dashed rounded-2xl p-8 text-center flex flex-col items-center justify-center cursor-pointer transition-all ${
                      isDragging 
                        ? 'border-sky-500 bg-sky-50/50 scale-98' 
                        : 'border-slate-200 hover:border-slate-300 bg-slate-50/30'
                    }`}
                    onClick={() => fileInputRef.current?.click()}
                  >
                    <input 
                      type="file" 
                      ref={fileInputRef} 
                      onChange={handleFileChange} 
                      accept="image/*" 
                      className="hidden" 
                    />
                    <div className="w-12 h-12 bg-sky-50 rounded-full flex items-center justify-center text-sky-500 mb-3">
                      <Upload className="w-6 h-6" />
                    </div>
                    <p className="text-sm font-bold text-slate-800">Drag & Drop your picture here</p>
                    <p className="text-xs text-slate-400 mt-1">or click to browse from device files</p>
                  </div>
                )}

                {/* WEBCAM CAMERA SNAP TAB */}
                {activeTab === 'camera' && (
                  <div className="flex flex-col items-center">
                    {cameraError ? (
                      <div className="text-center p-4 bg-red-50 rounded-2xl border border-red-100 mb-4">
                        <p className="text-xs text-red-600 font-medium">{cameraError}</p>
                        <button
                          type="button"
                          onClick={handleStartCamera}
                          className="mt-3 text-xs bg-white hover:bg-slate-50 text-red-600 border border-red-200 font-bold px-3 py-1.5 rounded-lg transition-all"
                        >
                          Retry Connection
                        </button>
                      </div>
                    ) : cameraStream ? (
                      <div className="relative w-64 h-64 rounded-2xl bg-black overflow-hidden border border-slate-100 shadow-md">
                        <video 
                          ref={videoRef} 
                          className="w-full h-full object-cover scale-x-[-1]" 
                          muted 
                          playsInline 
                        />
                        <div className="absolute inset-x-0 bottom-4 flex justify-center">
                          <button
                            type="button"
                            onClick={handleCapturePhoto}
                            className="bg-white text-slate-900 font-bold text-xs px-4 py-2 rounded-xl shadow-lg hover:scale-105 transition-all flex items-center gap-1.5 cursor-pointer"
                          >
                            <Camera className="w-4 h-4 text-sky-500" />
                            Snap Photo
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="w-64 h-64 rounded-2xl bg-slate-100 flex flex-col items-center justify-center text-slate-400">
                        {isCameraLoading ? (
                          <>
                            <RefreshCw className="w-8 h-8 animate-spin text-slate-400 mb-2" />
                            <p className="text-xs font-semibold">Connecting webcam...</p>
                          </>
                        ) : (
                          <>
                            <Camera className="w-8 h-8 text-slate-400 mb-2" />
                            <p className="text-xs font-semibold">Camera is not active</p>
                            <button
                              type="button"
                              onClick={handleStartCamera}
                              className="mt-3 text-xs bg-white text-slate-700 font-bold px-4 py-2 rounded-xl border border-slate-200 shadow-sm"
                            >
                              Activate Camera
                            </button>
                          </>
                        )}
                      </div>
                    )}
                  </div>
                )}

                {/* PRESETS TAB */}
                {activeTab === 'presets' && (
                  <div>
                    <p className="text-xs text-slate-400 text-center mb-4">Select from premium illustrated mock profiles:</p>
                    <div className="grid grid-cols-3 gap-3">
                      {PRESET_AVATARS.map((avatar, i) => (
                        <button
                          key={i}
                          type="button"
                          onClick={() => {
                            onImageChange(avatar);
                            setIsOpen(false);
                          }}
                          className="relative group rounded-2xl overflow-hidden aspect-square border-2 border-transparent hover:border-sky-500 transition-all shadow-xs cursor-pointer"
                        >
                          <img 
                            src={avatar} 
                            alt={`Preset ${i+1}`} 
                            className="w-full h-full object-cover" 
                            referrerPolicy="no-referrer"
                          />
                          <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-all">
                            <Check className="w-5 h-5 text-white" />
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

              </div>
              
              <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex justify-end">
                <button
                  type="button"
                  onClick={() => {
                    stopCamera();
                    setIsOpen(false);
                  }}
                  className="text-xs font-bold text-slate-500 hover:text-slate-800 px-4 py-2 cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
