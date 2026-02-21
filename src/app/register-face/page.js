"use client";
import React, { Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import WebcamCapture from '@/components/WebcamCapture';
import api from '@/lib/api';
import { ScanFace, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

function RegisterFaceContent() {
    const searchParams = useSearchParams();
    const router = useRouter();
    const empId = searchParams.get('id');
    const name = searchParams.get('name');

    const handleCapture = async (file) => {
        const formData = new FormData();
        formData.append('file', file);

        try {
            await api.post(`/employees/${empId}/register-face`, formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
            alert('Face registered successfully!');
            router.push('/employees');
        } catch (err) {
            console.error("Registration Error:", err);
            if (err.response) {
                console.error("Response Status:", err.response.status);
                console.error("Response Data:", err.response.data);
                alert(`Server Error (${err.response.status}): ${JSON.stringify(err.response.data.detail || err.response.data)}`);
            } else if (err.request) {
                console.error("No response received");
                alert("Network Error: No response from server. Check backend is running.");
            } else {
                console.error("Request setup error", err.message);
                alert(`Request Error: ${err.message}`);
            }
        }
    };

    if (!empId) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
                <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center mb-4">
                    <ScanFace size={24} className="text-red-400" />
                </div>
                <h2 className="text-xl font-bold text-slate-900 mb-2">Invalid Link</h2>
                <p className="text-slate-500 mb-4">No employee ID specified.</p>
                <Link href="/employees" className="btn-primary">
                    <ArrowLeft size={16} /> Back to Employees
                </Link>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center gap-4">
                <Link href="/employees" className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 transition-colors text-slate-600">
                    <ArrowLeft size={18} />
                </Link>
                <div>
                    <p className="text-sm font-semibold text-blue-600 tracking-wider uppercase mb-0.5">Face Registration</p>
                    <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
                        Registering: <span className="text-blue-600">{name}</span>
                    </h1>
                    <p className="text-slate-500 text-sm mt-0.5">ID: {empId} — Look directly at the camera</p>
                </div>
            </div>

            <div className="flex justify-center">
                <WebcamCapture onCapture={handleCapture} label="Register Face" autoCaptureEnabled={false} />
            </div>
        </div>
    );
}

export default function RegisterFacePage() {
    return (
        <Suspense fallback={
            <div className="flex items-center justify-center min-h-[60vh]">
                <div className="animate-spin h-8 w-8 border-3 border-blue-500 border-t-transparent rounded-full"></div>
            </div>
        }>
            <RegisterFaceContent />
        </Suspense>
    );
}
