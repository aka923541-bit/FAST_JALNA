import React, { useState } from 'react';
import { Upload, X, CheckCircle2, AlertCircle, Sparkles, Send, Building2, User, Phone, MapPin, FileText } from 'lucide-react';
import { BusinessApplication } from '../types';
import { submitApplication } from '../services/dbService';

interface ApplicationFormProps {
  onApplicationSubmitted: (app: BusinessApplication) => void;
}

const CATEGORIES = [
  'Retail & Clothing Shop',
  'Food, Sweets & Restaurant',
  'Agriculture & Farm Supplies',
  'Manufacturing & Handicraft',
  'Healthcare & Pharmacy',
  'Professional & Repair Services',
  'Other Local Business'
];

export const ApplicationForm: React.FC<ApplicationFormProps> = ({ onApplicationSubmitted }) => {
  const [businessName, setBusinessName] = useState('');
  const [ownerName, setOwnerName] = useState('');
  const [phone, setPhone] = useState('');
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [address, setAddress] = useState('');
  const [description, setDescription] = useState('');
  const [imageFiles, setImageFiles] = useState<File[]>([]);
  const [imagePreviews, setImagePreviews] = useState<string[]>([]);
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successApp, setSuccessApp] = useState<BusinessApplication | null>(null);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files) return;
    const filesArray = Array.from(e.target.files);
    
    if (imageFiles.length + filesArray.length > 5) {
      setErrorMsg('Maximum 5 photos allowed.');
      return;
    }

    setErrorMsg('');
    const newFiles = [...imageFiles, ...filesArray];
    setImageFiles(newFiles);

    const newPreviews = filesArray.map(file => URL.createObjectURL(file));
    setImagePreviews([...imagePreviews, ...newPreviews]);
  };

  const removeImage = (index: number) => {
    const updatedFiles = imageFiles.filter((_, i) => i !== index);
    const updatedPreviews = imagePreviews.filter((_, i) => i !== index);
    setImageFiles(updatedFiles);
    setImagePreviews(updatedPreviews);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!businessName || !ownerName || !phone || !address || !description) {
      setErrorMsg('Please fill in all required fields.');
      return;
    }

    if (phone.length < 10) {
      setErrorMsg('Please enter a valid 10-digit phone number.');
      return;
    }

    setIsSubmitting(true);

    try {
      const newApp = await submitApplication(
        {
          businessName,
          ownerName,
          phone,
          category,
          address,
          description,
          imageUrls: []
        },
        imageFiles
      );

      setSuccessApp(newApp);
      onApplicationSubmitted(newApp);
    } catch (err: any) {
      console.error(err);
      setErrorMsg(err.message || 'Failed to submit application. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setBusinessName('');
    setOwnerName('');
    setPhone('');
    setCategory(CATEGORIES[0]);
    setAddress('');
    setDescription('');
    setImageFiles([]);
    setImagePreviews([]);
    setSuccessApp(null);
  };

  if (successApp) {
    return (
      <div className="max-w-3xl mx-auto p-8 bg-slate-900 border border-emerald-500/30 rounded-2xl shadow-2xl text-center">
        <div className="w-16 h-16 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mx-auto mb-4 border border-emerald-500/30">
          <CheckCircle2 className="w-8 h-8" />
        </div>
        <h2 className="text-2xl sm:text-3xl font-black text-white mb-2">Application Submitted Successfully!</h2>
        <p className="text-slate-300 text-sm max-w-lg mx-auto mb-6">
          Thank you, <strong className="text-white">{successApp.ownerName}</strong>. Your shop <strong className="text-white">{successApp.businessName}</strong> has been registered for the Fast Jalna Free AI Video Campaign.
        </p>

        <div className="bg-slate-950 p-6 rounded-xl border border-slate-800 max-w-md mx-auto mb-8 text-left">
          <p className="text-xs text-slate-400 uppercase tracking-wider mb-1 font-semibold">Your Tracking Reference Code</p>
          <div className="text-2xl font-mono font-bold text-emerald-400 tracking-wider mb-4">
            {successApp.trackingCode}
          </div>
          <p className="text-xs text-slate-300">
            Save this tracking code or your phone number (<strong className="text-white">{successApp.phone}</strong>) to check your review and video production status anytime.
          </p>
        </div>

        <button
          onClick={resetForm}
          className="px-6 py-3 bg-slate-800 hover:bg-slate-700 text-white font-medium rounded-xl text-sm transition-colors border border-slate-700"
        >
          Submit Another Application
        </button>
      </div>
    );
  }

  return (
    <section id="apply-form" className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl p-6 sm:p-10 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/5 rounded-full blur-3xl pointer-events-none"></div>

        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-semibold mb-3 border border-emerald-500/20">
            <Sparkles className="w-3.5 h-3.5" /> 100% Free Campaign
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">Apply for a Free Promotional Video</h2>
          <p className="mt-2 text-sm text-slate-400">
            Fill out your shop details below. Our team in Jalna will inspect and create your AI promotional video campaign.
          </p>
        </div>

        {errorMsg && (
          <div className="mb-6 p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-sm flex items-center gap-3">
            <AlertCircle className="w-5 h-5 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2 flex items-center gap-1.5">
                <Building2 className="w-4 h-4 text-blue-400" /> Business / Shop Name *
              </label>
              <input
                type="text"
                required
                value={businessName}
                onChange={e => setBusinessName(e.target.value)}
                placeholder="e.g. Shree Ganesh Handloom"
                className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white placeholder-slate-600 focus:outline-none focus:border-blue-500 text-sm transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2 flex items-center gap-1.5">
                <User className="w-4 h-4 text-blue-400" /> Owner Full Name *
              </label>
              <input
                type="text"
                required
                value={ownerName}
                onChange={e => setOwnerName(e.target.value)}
                placeholder="e.g. Ramesh Kulkarni"
                className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white placeholder-slate-600 focus:outline-none focus:border-blue-500 text-sm transition-colors"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2 flex items-center gap-1.5">
                <Phone className="w-4 h-4 text-blue-400" /> Phone Number (WhatsApp preferred) *
              </label>
              <input
                type="tel"
                required
                maxLength={10}
                value={phone}
                onChange={e => setPhone(e.target.value.replace(/\D/g, ''))}
                placeholder="10-digit mobile number"
                className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white placeholder-slate-600 focus:outline-none focus:border-blue-500 text-sm transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2 flex items-center gap-1.5">
                <FileText className="w-4 h-4 text-blue-400" /> Business Category *
              </label>
              <select
                value={category}
                onChange={e => setCategory(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-blue-500 text-sm transition-colors"
              >
                {CATEGORIES.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2 flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-blue-400" /> Business Address in Jalna *
            </label>
            <textarea
              required
              rows={2}
              value={address}
              onChange={e => setAddress(e.target.value)}
              placeholder="Shop No, Market Name, Street, Jalna - 431203"
              className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white placeholder-slate-600 focus:outline-none focus:border-blue-500 text-sm transition-colors resize-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2 flex items-center gap-1.5">
              <FileText className="w-4 h-4 text-blue-400" /> Describe Your Products / Services *
            </label>
            <textarea
              required
              rows={3}
              value={description}
              onChange={e => setDescription(e.target.value)}
              placeholder="Tell us what you sell, your specialties, and why customers love your shop..."
              className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white placeholder-slate-600 focus:outline-none focus:border-blue-500 text-sm transition-colors"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2 flex items-center justify-between">
              <span className="flex items-center gap-1.5">
                <Upload className="w-4 h-4 text-blue-400" /> Business Photos (Shop front, products, owner)
              </span>
              <span className="text-xs text-slate-400 font-normal">Max 5 photos</span>
            </label>
            
            <div className="border-2 border-dashed border-slate-800 rounded-2xl p-6 text-center hover:border-slate-700 transition-colors bg-slate-950/50">
              <input
                type="file"
                accept="image/*"
                multiple
                onChange={handleImageChange}
                className="hidden"
                id="photo-upload"
              />
              <label htmlFor="photo-upload" className="cursor-pointer flex flex-col items-center">
                <div className="w-12 h-12 rounded-xl bg-blue-600/10 text-blue-400 flex items-center justify-center mb-2 border border-blue-600/20">
                  <Upload className="w-6 h-6" />
                </div>
                <span className="text-sm font-medium text-white mb-1">Click to upload business photos</span>
                <span className="text-xs text-slate-400">PNG, JPG, WEBP up to 10MB each</span>
              </label>
            </div>

            {imagePreviews.length > 0 && (
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 mt-4">
                {imagePreviews.map((preview, idx) => (
                  <div key={idx} className="relative group rounded-xl overflow-hidden aspect-square bg-slate-950 border border-slate-800">
                    <img src={preview} alt="Upload preview" className="w-full h-full object-cover" />
                    <button
                      type="button"
                      onClick={() => removeImage(idx)}
                      className="absolute top-1.5 right-1.5 w-6 h-6 rounded-full bg-red-600/90 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                      title="Remove photo"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-4 px-6 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-base shadow-xl shadow-emerald-600/20 transition-all flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer"
          >
            {isSubmitting ? (
              <>
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                <span>Submitting Application...</span>
              </>
            ) : (
              <>
                <Send className="w-5 h-5" />
                <span>Submit Free Video Application</span>
              </>
            )}
          </button>
        </form>
      </div>
    </section>
  );
};
