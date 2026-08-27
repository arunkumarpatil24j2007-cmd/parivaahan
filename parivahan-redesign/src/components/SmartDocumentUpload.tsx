import React, { useState, useRef } from 'react';
import { compressDocumentImage, type CompressionResult } from '../lib/documentCompressor';
import {
  Upload,
  CheckCircle2,
  AlertTriangle,
  FileCheck,
  Eye,
  Trash2,
  Loader2,
  FileText
} from 'lucide-react';

export interface DocumentSpec {
  id: string;
  name: string;
  category: 'PHOTO' | 'SIGNATURE' | 'PROOF_DOC' | 'MEDICAL_FORM';
  allowedFormats: string[];
  maxSizeKB: number;
  recommendedDimensions: string;
  description: string;
  isMandatory: boolean;
}

interface SmartDocumentUploadProps {
  spec: DocumentSpec;
  onUploadSuccess: (file: File | Blob, result: CompressionResult) => void;
  onRemove?: () => void;
}

export const SmartDocumentUpload: React.FC<SmartDocumentUploadProps> = ({
  spec,
  onUploadSuccess,
  onRemove
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [compressing, setCompressing] = useState(false);
  const [result, setResult] = useState<CompressionResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [previewModalOpen, setPreviewModalOpen] = useState(false);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    const file = files[0];
    setError(null);
    setCompressing(true);

    try {
      const isSignature = spec.category === 'SIGNATURE';
      const compressionRes = await compressDocumentImage(file, spec.maxSizeKB * 1024, isSignature);
      setResult(compressionRes);
      setCompressing(false);
      onUploadSuccess(compressionRes.file, compressionRes);
    } catch (err: any) {
      setCompressing(false);
      setError(err?.message || 'Failed to process document.');
    }
  };

  const handleRemove = () => {
    setResult(null);
    setError(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
    if (onRemove) onRemove();
  };

  return (
    <div className="bg-card rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-xs transition-all space-y-3">
      {/* Header & Specs */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <h4 className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
            <span>{spec.name}</span>
            {spec.isMandatory && <span className="text-rose-500 font-bold">*</span>}
          </h4>
          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 uppercase">
            {spec.category.replace('_', ' ')}
          </span>
        </div>

        <div className="flex items-center gap-2 text-xs text-slate-500 font-medium">
          <span className="inline-flex items-center gap-1">
            <FileText className="w-3.5 h-3.5 text-ashoka-blue" />
            <span>{spec.allowedFormats.join(', ')}</span>
          </span>
          <span>•</span>
          <span>Max {spec.maxSizeKB} KB</span>
        </div>
      </div>

      {/* Upload Box / Simple Success State */}
      {!result ? (
        <div>
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            accept={spec.allowedFormats.map((f) => `.${f.toLowerCase()}`).join(',')}
            className="hidden"
            id={`upload-${spec.id}`}
          />

          <label
            htmlFor={`upload-${spec.id}`}
            className={`border-2 border-dashed rounded-xl p-5 flex flex-col items-center justify-center text-center cursor-pointer transition-all ${
              compressing
                ? 'bg-blue-50/50 border-ashoka-blue/40'
                : 'bg-slate-50/60 hover:bg-blue-50/30 border-slate-300 hover:border-ashoka-blue/60'
            }`}
          >
            {compressing ? (
              <div className="flex flex-col items-center gap-2 text-ashoka-blue py-2">
                <Loader2 className="w-6 h-6 animate-spin" />
                <span className="text-xs font-bold">Uploading document...</span>
              </div>
            ) : (
              <>
                <div className="w-10 h-10 rounded-full bg-blue-50 text-ashoka-blue flex items-center justify-center mb-1.5 shadow-2xs">
                  <Upload className="w-5 h-5" />
                </div>
                <div className="text-xs font-bold text-slate-900">
                  Click or drag file to upload {spec.name}
                </div>
              </>
            )}
          </label>

          {error && (
            <div className="mt-2 p-2.5 rounded-lg bg-rose-50 border border-rose-200 text-xs text-rose-700 flex items-center gap-1.5">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}
        </div>
      ) : (
        <div className="p-3.5 rounded-xl bg-emerald-50/50 border border-emerald-200/80 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            {result.previewUrl ? (
              <img
                src={result.previewUrl}
                alt="Uploaded preview"
                className="w-12 h-12 object-cover rounded-lg border border-emerald-200 bg-white shadow-2xs shrink-0"
              />
            ) : (
              <div className="w-12 h-12 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                <FileCheck className="w-6 h-6" />
              </div>
            )}

            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-xs font-bold text-emerald-950">{spec.name} Uploaded</span>
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              </div>
              <span className="text-[11px] font-medium text-emerald-700">Ready for submission</span>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {result.previewUrl && (
              <button
                type="button"
                onClick={() => setPreviewModalOpen(true)}
                className="px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-slate-700 hover:text-ashoka-blue text-xs font-semibold flex items-center gap-1 shadow-2xs hover:bg-slate-50 transition"
              >
                <Eye className="w-3.5 h-3.5" />
                <span>Preview</span>
              </button>
            )}
            <button
              type="button"
              onClick={handleRemove}
              className="px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-rose-600 hover:bg-rose-50 text-xs font-semibold flex items-center gap-1 shadow-2xs transition"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Remove</span>
            </button>
          </div>
        </div>
      )}

      {/* Full Preview Modal */}
      {previewModalOpen && result?.previewUrl && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-card rounded-2xl max-w-lg w-full p-5 space-y-4 border border-line shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-ink flex items-center gap-2">
                <Eye className="w-4 h-4 text-ashoka-blue" />
                <span>{spec.name} - Preview</span>
              </h3>
              <button
                onClick={() => setPreviewModalOpen(false)}
                className="p-1 rounded-lg text-muted hover:text-ink hover:bg-slate-100"
              >
                ✕
              </button>
            </div>
            <div className="p-2 rounded-xl bg-slate-100 border border-line flex items-center justify-center max-h-96 overflow-auto">
              <img src={result.previewUrl} alt={spec.name} className="max-h-80 object-contain rounded" />
            </div>
            <button
              onClick={() => setPreviewModalOpen(false)}
              className="w-full py-2.5 rounded-xl bg-ashoka-navy text-white text-xs font-bold hover:bg-ashoka-blue transition"
            >
              Close Preview
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
