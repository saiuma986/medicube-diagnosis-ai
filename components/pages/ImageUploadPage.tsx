import React from 'react';
import type { MedicalImages } from '../../types';
import { Step3_ImageUpload } from '../FormSteps';
import { AlertIcon } from '../icons/AlertIcon';

interface ImageUploadPageProps {
  t: { [key:string]: string};
  medicalImages: MedicalImages;
  onImageChange: (file: File | null, type: keyof MedicalImages) => void;
  onNext: () => void;
  onBack: () => void;
  error: string | null;
}

export const ImageUploadPage: React.FC<ImageUploadPageProps> = ({ t, medicalImages, onImageChange, onNext, onBack, error }) => {
  return (
    <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-lg">
      <Step3_ImageUpload medicalImages={medicalImages} onImageChange={onImageChange} t={t} />
      <div className="mt-8">
        {error && (
          <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 rounded-md flex items-start gap-3 mb-4" role="alert">
            <AlertIcon className="h-6 w-6 flex-shrink-0 mt-0.5" />
            <p>{error}</p>
          </div>
        )}
        <div className="flex justify-between items-center">
          <button onClick={onBack} className="bg-slate-200 hover:bg-slate-300 text-slate-800 font-bold py-3 px-6 rounded-lg transition-colors">{t.back}</button>
          <div className="flex items-center gap-4">
            <button onClick={onNext} className="font-bold text-slate-600 hover:bg-slate-100 py-3 px-6 rounded-lg transition-colors">{t.skip}</button>
            <button onClick={onNext} className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg transition-colors">{t.next}</button>
          </div>
        </div>
      </div>
    </div>
  );
};