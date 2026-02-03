import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  Briefcase,
  DollarSign,
  Calendar,
  MapPin,
  TrendingUp,
  Award,
  Building2,
  Target,
  Check,
  Mic,
  MicOff,
  Upload,
  FileText,
  X,
  Layers
} from 'lucide-react';
import { VoiceInputModal } from './VoiceInputModal';
import { VoiceInputButton } from './VoiceInputField';
import { processResume, processJobDescription } from '../lib/documentService';
import { ProcessingAnimation } from './ProcessingAnimation';

interface JobOfferFormProps {
  onComplete: (data: any) => void;
  onBack: (formData?: any) => void;
  onSaveProgress?: (data: any) => void;
  initialData?: any;
  initialStep?: number;
  negotiationId?: string;
  userId?: string;
}

interface FormData {
  // Basic Info
  companyName: string;
  companyLinkedIn?: string;
  companyInputType?: 'name' | 'linkedin';
  jobTitle: string;
  industry: string;
  experienceLevel: string;
  yearsOfExperience: number; // Free-form experience in years
  customExperienceLevel?: string; // Custom experience level if "Other" is selected

  // Compensation
  baseSalary: string;
  salaryAmount: number; // Slider value
  currency: string;
  bonusAmount: string;
  equityOffered: string;

  // Details
  startDate: string;
  location: string;
  workArrangement: string;

  // Benefits
  healthInsurance: boolean;
  retirement401k: boolean;
  pto: string;
  otherBenefits: string;

  // Step 5: Resume & Job Description
  resumeInputType?: 'upload' | 'manual';
  resumeFile?: File;
  resumeFileName?: string;
  criticalSkills?: string;
  jobDescInputType?: 'upload' | 'manual';
  jobDescFile?: File;
  jobDescFileName?: string;
  jobDescription?: string;
  currentStep?: number;
}

export function JobOfferForm({ onComplete, onBack, onSaveProgress, initialData, initialStep, negotiationId, userId }: JobOfferFormProps) {
  // Initialize currentStep from localStorage, initialStep prop, or default to 1
  const getInitialStep = (): number => {
    if (initialStep) return initialStep;
    const savedStep = localStorage.getItem('jobOfferCurrentStep');
    if (savedStep) {
      const parsed = parseInt(savedStep, 10);
      if (!isNaN(parsed) && parsed >= 1 && parsed <= 5) {
        return parsed;
      }
    }
    return 1;
  };

  const [currentStep, setCurrentStep] = useState(getInitialStep());
  const [isProcessing, setIsProcessing] = useState(false);
  const totalSteps = 5;


  const defaultFormData: FormData = {
    companyName: '',
    jobTitle: '',
    industry: '',
    experienceLevel: '',
    yearsOfExperience: 0,
    baseSalary: '100,000',
    salaryAmount: 100000,
    currency: 'USD',
    bonusAmount: '',
    equityOffered: '',
    startDate: '',
    location: '',
    workArrangement: '',
    healthInsurance: false,
    retirement401k: false,
    pto: '',
    otherBenefits: '',
  };

  // Initialize form data from localStorage or initialData
  const getInitialFormData = (): FormData => {
    // Try to load from localStorage first
    const savedData = localStorage.getItem('jobOfferFormData');
    if (savedData) {
      try {
        const parsed = JSON.parse(savedData);
        // Merge with initialData if provided (initialData takes precedence)
        return { ...parsed, ...initialData };
      } catch (e) {
        console.error('Failed to parse saved form data:', e);
      }
    }
    // Fall back to initialData or defaults
    return { ...defaultFormData, ...initialData };
  };

  const [formData, setFormData] = useState<FormData>(getInitialFormData());

  // Save form data to localStorage whenever it changes (excluding File objects)
  useEffect(() => {
    // Create a copy of formData without File objects (they can't be serialized)
    const { resumeFile, jobDescFile, ...serializableData } = formData;
    localStorage.setItem('jobOfferFormData', JSON.stringify(serializableData));
  }, [formData]);

  // Save current step to localStorage
  useEffect(() => {
    localStorage.setItem('jobOfferCurrentStep', currentStep.toString());
  }, [currentStep]);

  // Voice Input State
  const [isGlobalVoiceMode, setIsGlobalVoiceMode] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [activeVoiceField, setActiveVoiceField] = useState<keyof FormData | null>(null);
  const [voiceTranscript, setVoiceTranscript] = useState('');

  // Track completed steps for non-sequential navigation
  const [completedSteps, setCompletedSteps] = useState<Set<number>>(() => {
    const saved = localStorage.getItem('jobOfferCompletedSteps');
    if (saved) {
      try {
        return new Set(JSON.parse(saved));
      } catch (e) {
        return new Set();
      }
    }
    return new Set();
  });

  // Save completed steps to localStorage
  useEffect(() => {
    localStorage.setItem('jobOfferCompletedSteps', JSON.stringify(Array.from(completedSteps)));
  }, [completedSteps]);

  // Step 4 voice recording state
  const [isRecordingBenefits, setIsRecordingBenefits] = useState(false);

  // Voice Input Handlers
  const startGlobalVoice = () => {
    setIsGlobalVoiceMode(true);
    setIsListening(true);
    setVoiceTranscript('');

    // Mock: Start listening for global commands
    simulateVoiceRecognition(null);
  };

  const stopGlobalVoice = () => {
    setIsGlobalVoiceMode(false);
    setIsListening(false);
    setVoiceTranscript('');
    setActiveVoiceField(null);
  };

  const startFieldVoice = (field: keyof FormData) => {
    setActiveVoiceField(field);
    setIsListening(true);
    setVoiceTranscript('');

    // Mock: Start listening for specific field
    simulateVoiceRecognition(field);
  };

  const stopFieldVoice = () => {
    setIsListening(false);
    setVoiceTranscript('');
    setActiveVoiceField(null);
  };

  // Mock voice recognition simulation
  const simulateVoiceRecognition = (targetField: keyof FormData | null) => {
    // Simulate listening delay
    setTimeout(() => {
      if (targetField) {
        // Per-field voice input
        const mockInputs: Record<string, string> = {
          companyName: 'Acme Corporation',
          jobTitle: 'Senior Software Engineer',
          location: 'San Francisco, California',
          bonusAmount: '25,000',
          equityOffered: '50,000 RSUs',
          pto: '25 days',
          otherBenefits: 'Learning budget and gym membership'
        };

        const value = mockInputs[targetField as string] || 'Voice input received';
        setVoiceTranscript(value);

        // Apply to field after brief delay
        setTimeout(() => {
          updateField(targetField, value);
          stopFieldVoice();
        }, 1000);
      } else {
        // Global voice mode - Smart field detection
        setVoiceTranscript('The company is called TechStart Inc and the role is Product Manager');

        setTimeout(() => {
          updateField('companyName', 'TechStart Inc');
          updateField('jobTitle', 'Product Manager');
          setVoiceTranscript('Applied company name and job title');

          setTimeout(() => {
            stopGlobalVoice();
          }, 1500);
        }, 1500);
      }
    }, 500);
  };

  const handleNext = async () => {
    // Mark current step as completed
    setCompletedSteps(prev => new Set(prev).add(currentStep));

    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    } else {
      // Final step - process documents
      if (negotiationId && userId) {
        setIsProcessing(true);
        try {
          console.log('\n' + '='.repeat(80));
          console.log('🟢 STARTING DOCUMENT PROCESSING');
          console.log('='.repeat(80));
          console.log('⏰ Timestamp:', new Date().toISOString());
          console.log('🆔 Negotiation ID:', negotiationId);
          console.log('👤 User ID:', userId);

          console.log('\n📋 FORM DATA SUMMARY:');
          console.log('  Resume Input Type:', formData.resumeInputType || 'upload (default)');
          console.log('  Resume File:', formData.resumeFile ? {
            name: formData.resumeFile.name,
            size: `${(formData.resumeFile.size / 1024).toFixed(2)} KB`,
            type: formData.resumeFile.type,
          } : 'None');
          console.log('  Resume Text:', formData.criticalSkills ? `${formData.criticalSkills.length} characters` : 'None');
          console.log('  Job Desc Input Type:', formData.jobDescInputType || 'Not set');
          console.log('  Job Desc File:', formData.jobDescFile ? {
            name: formData.jobDescFile.name,
            size: `${(formData.jobDescFile.size / 1024).toFixed(2)} KB`,
            type: formData.jobDescFile.type,
          } : 'None');
          console.log('  Job Desc Text:', formData.jobDescription ? `${formData.jobDescription.length} characters` : 'None');

          // Process Resume
          console.log('\n' + '-'.repeat(80));
          console.log('📄 STEP 1: PROCESSING RESUME');
          console.log('-'.repeat(80));

          const isResumeUpload = !formData.resumeInputType || formData.resumeInputType === 'upload';
          console.log('🔍 Resume Mode:', isResumeUpload ? 'FILE UPLOAD' : 'MANUAL TEXT');

          if (isResumeUpload && formData.resumeFile) {
            console.log('📤 Uploading resume file...');
            console.log('   File Name:', formData.resumeFile.name);
            console.log('   File Size:', `${(formData.resumeFile.size / 1024).toFixed(2)} KB`);
            console.log('   File Type:', formData.resumeFile.type);

            const startTime = Date.now();
            const result = await processResume(negotiationId, userId, formData.resumeFile, true);
            const duration = ((Date.now() - startTime) / 1000).toFixed(2);

            console.log(`⏱️  Processing took ${duration}s`);
            console.log('📊 Result:', result);

            if (result.success) {
              console.log('✅ Resume file processed successfully!');
              if (result.skills) {
                console.log('   Skills extracted:', result.skills);
              }
            } else {
              console.error('❌ Resume file processing FAILED!');
              console.error('   Error:', result.error);
              alert(`Resume processing failed: ${result.error}`);
            }
          } else if (!isResumeUpload && formData.criticalSkills) {
            console.log('📝 Processing resume text...');
            console.log('   Text Length:', formData.criticalSkills.length, 'characters');
            console.log('   Preview:', formData.criticalSkills.substring(0, 100) + '...');

            const startTime = Date.now();
            const result = await processResume(negotiationId, userId, formData.criticalSkills, false);
            const duration = ((Date.now() - startTime) / 1000).toFixed(2);

            console.log(`⏱️  Processing took ${duration}s`);
            console.log('📊 Result:', result);

            if (result.success) {
              console.log('✅ Resume text processed successfully!');
              if (result.skills) {
                console.log('   Skills extracted:', result.skills);
              }
            } else {
              console.error('❌ Resume text processing FAILED!');
              console.error('   Error:', result.error);
              alert(`Resume processing failed: ${result.error}`);
            }
          } else {
            console.warn('⚠️  NO RESUME DATA TO PROCESS!');
            console.warn('   Mode:', isResumeUpload ? 'UPLOAD' : 'MANUAL');
            console.warn('   Has File:', !!formData.resumeFile);
            console.warn('   Has Text:', !!formData.criticalSkills);
            console.warn('   ⚠️  This is a validation error - user should not reach this state!');
          }

          // Process Job Description
          console.log('\n' + '-'.repeat(80));
          console.log('📝 STEP 2: PROCESSING JOB DESCRIPTION');
          console.log('-'.repeat(80));
          console.log('🔍 Job Description Mode:', formData.jobDescInputType || 'Not set');

          if (formData.jobDescInputType === 'upload' && formData.jobDescFile) {
            console.log('📤 Uploading job description file...');
            console.log('   File Name:', formData.jobDescFile.name);
            console.log('   File Size:', `${(formData.jobDescFile.size / 1024).toFixed(2)} KB`);
            console.log('   File Type:', formData.jobDescFile.type);

            const startTime = Date.now();
            const result = await processJobDescription(negotiationId, userId, formData.jobDescFile, true);
            const duration = ((Date.now() - startTime) / 1000).toFixed(2);

            console.log(`⏱️  Processing took ${duration}s`);
            console.log('📊 Result:', result);

            if (result.success) {
              console.log('✅ Job description file processed successfully!');
              if (result.skills) {
                console.log('   Skills extracted:', result.skills);
              }
            } else {
              console.error('❌ Job description file processing FAILED!');
              console.error('   Error:', result.error);
              alert(`Job description processing failed: ${result.error}`);
            }
          } else if (formData.jobDescInputType === 'manual' && formData.jobDescription) {
            console.log('📝 Processing job description text...');
            console.log('   Text Length:', formData.jobDescription.length, 'characters');
            console.log('   Preview:', formData.jobDescription.substring(0, 100) + '...');

            const startTime = Date.now();
            const result = await processJobDescription(negotiationId, userId, formData.jobDescription, false);
            const duration = ((Date.now() - startTime) / 1000).toFixed(2);

            console.log(`⏱️  Processing took ${duration}s`);
            console.log('📊 Result:', result);

            if (result.success) {
              console.log('✅ Job description text processed successfully!');
              if (result.skills) {
                console.log('   Skills extracted:', result.skills);
              }
            } else {
              console.error('❌ Job description text processing FAILED!');
              console.error('   Error:', result.error);
              alert(`Job description processing failed: ${result.error}`);
            }
          } else {
            console.warn('⚠️  NO JOB DESCRIPTION DATA TO PROCESS!');
            console.warn('   Mode:', formData.jobDescInputType || 'Not set');
            console.warn('   Has File:', !!formData.jobDescFile);
            console.warn('   Has Text:', !!formData.jobDescription);
            console.warn('   ⚠️  This is a validation error - user should not reach this state!');
          }

          console.log('\n' + '='.repeat(80));
          console.log('🎉 DOCUMENT PROCESSING COMPLETED SUCCESSFULLY!');
          console.log('='.repeat(80) + '\n');
        } catch (error) {
          console.error('\n' + '='.repeat(80));
          console.error('🔴 CRITICAL ERROR DURING DOCUMENT PROCESSING');
          console.error('='.repeat(80));
          alert(`Error processing documents: ${error instanceof Error ? error.message : 'Unknown error'}`);
          // We continue even if processing fails, as the backend can retry or user can update later
        } finally {
          setIsProcessing(false);
        }
      }

      // Clear localStorage after successful completion
      localStorage.removeItem('jobOfferFormData');
      localStorage.removeItem('jobOfferCurrentStep');
      localStorage.removeItem('jobOfferCompletedSteps');

      onComplete(formData);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    } else {
      onBack();
    }
  };
  const handleSaveAndClose = () => {
    console.log('💾 JobOfferForm: Saving and closing with formData:', {
      companyName: formData.companyName,
      jobTitle: formData.jobTitle,
      currentStep,
      hasResumeFile: !!formData.resumeFile,
      hasJobDescFile: !!formData.jobDescFile,
    });
    // Pass formData with currentStep to onBack
    // This will trigger handleSaveAndClose in App.tsx which handles the database update
    onBack({ ...formData, currentStep });
  };


  const updateField = (field: keyof FormData, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const isStepValid = () => {
    switch (currentStep) {
      case 1:
        const hasCompanyInfo = formData.companyInputType === 'linkedin'
          ? formData.companyLinkedIn
          : formData.companyName;
        return hasCompanyInfo && formData.jobTitle && formData.industry && formData.experienceLevel;
      case 2:
        return formData.baseSalary;
      case 3:
        return formData.location && formData.workArrangement;
      case 4:
        return true; // Benefits are optional
      case 5:
        // Both Resume and Job Description are now MANDATORY
        const isResumeUpload = !formData.resumeInputType || formData.resumeInputType === 'upload';
        const hasResume = isResumeUpload
          ? formData.resumeFile
          : formData.criticalSkills;

        const isJobDescUpload = !formData.jobDescInputType || formData.jobDescInputType === 'upload';
        const hasJobDescription = isJobDescUpload
          ? formData.jobDescFile
          : formData.jobDescription;

        return !!hasResume && !!hasJobDescription;
      default:
        return false;
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
    >
      {/* Backdrop Blur */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={handleSaveAndClose}
        className="absolute inset-0 bg-black/60 backdrop-blur-xl"
      />

      {/* Modal Content */}
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.95, opacity: 0 }}
        transition={{ duration: 0.3, ease: 'easeOut' }}
        className="relative w-full max-w-xl rounded-3xl bg-gradient-to-br from-[#0a0a0a] via-[#050505] to-[#000000] shadow-2xl overflow-hidden"
      >
        {/* Multi-layer Radiating Silver Border Effect */}
        <div className="absolute inset-0 rounded-3xl p-[3px] bg-gradient-to-br from-zinc-400/70 via-zinc-300/50 to-zinc-500/70 pointer-events-none">
          <div className="w-full h-full bg-gradient-to-br from-[#0a0a0a] via-[#050505] to-[#000000] rounded-3xl" />
        </div>

        {/* Inner glow layer */}
        <div className="absolute inset-[3px] rounded-3xl shadow-[inset_0_0_20px_rgba(161,161,170,0.2)] pointer-events-none" />

        {/* Animated radial glow effect */}
        <motion.div
          animate={{
            opacity: [0.4, 0.7, 0.4],
            scale: [1, 1.02, 1],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute inset-0 rounded-3xl"
          style={{
            background: 'radial-gradient(circle at 50% 0%, rgba(161, 161, 170, 0.25), transparent 60%)',
            pointerEvents: 'none'
          }}
        />

        {/* Content wrapper */}
        <div className="relative z-10 pt-3">
          {/* Close Button - Top Right of Modal */}
          <button
            onClick={handleSaveAndClose}
            className="absolute top-6 right-6 z-50 w-10 h-10 flex items-center justify-center rounded-full bg-white/5 border border-zinc-800/50 text-gray-400 hover:bg-white/10 hover:text-white hover:border-zinc-700 transition-all"
            title="Save & Exit to Dashboard"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>

          {/* Progress Header */}
          <div className="border-b border-zinc-800/60 backdrop-blur-xl bg-black/40 px-8 py-4 pr-16">
            {/* Step Title */}
            <AnimatePresence mode="wait">
              {currentStep === 1 && (
                <motion.h2
                  key="subtitle1"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  transition={{ duration: 0.2 }}
                  className="text-white text-xl text-center mb-4"
                >
                  Tell us about your new opportunity
                </motion.h2>
              )}
              {currentStep === 2 && (
                <motion.h2
                  key="subtitle2"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  transition={{ duration: 0.2 }}
                  className="text-white text-xl text-center mb-4"
                >
                  Help us understand the financial package
                </motion.h2>
              )}
              {currentStep === 3 && (
                <motion.h2
                  key="subtitle3"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  transition={{ duration: 0.2 }}
                  className="text-white text-xl text-center mb-4"
                >
                  When and where will you work?
                </motion.h2>
              )}
              {currentStep === 4 && (
                <motion.h2
                  key="subtitle4"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  transition={{ duration: 0.2 }}
                  className="text-white text-xl text-center mb-4"
                >
                  Additional perks and benefits (optional)
                </motion.h2>
              )}
              {currentStep === 5 && (
                <motion.h2
                  key="subtitle5"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  transition={{ duration: 0.2 }}
                  className="text-white text-xl text-center mb-4"
                >
                  Upload your resume and job description
                </motion.h2>
              )}
            </AnimatePresence>

            {/* Single Line Progress */}
            <div className="flex items-center justify-between mb-3">
              <span className="text-white text-sm">Step {currentStep} of {totalSteps}</span>
              <span className="text-[#39FF14] text-sm">{currentStep === totalSteps ? 'Almost done!' : `${Math.round((currentStep / totalSteps) * 100)}% Complete`}</span>
            </div>

            {/* Progress Bar */}
            <div className="h-1.5 bg-white/5 rounded-full overflow-hidden mb-4">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${(currentStep / totalSteps) * 100}%` }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
                className="h-full bg-gradient-to-r from-[#39FF14] to-[#2dd10f]"
              />
            </div>

            {/* Step Navigation Dots */}
            <div className="flex items-center justify-center gap-2">
              {[1, 2, 3, 4, 5].map((step) => {
                const isCompleted = completedSteps.has(step);
                const isCurrent = currentStep === step;
                const isClickable = isCompleted || step === 1;

                return (
                  <button
                    key={step}
                    onClick={() => isClickable && setCurrentStep(step)}
                    disabled={!isClickable}
                    className={`
                    transition-all
                    ${isCurrent
                        ? 'w-8 h-2 bg-[#39FF14] rounded-full'
                        : isCompleted
                          ? 'w-2 h-2 bg-[#39FF14]/60 rounded-full hover:bg-[#39FF14] cursor-pointer'
                          : 'w-2 h-2 bg-white/20 rounded-full cursor-not-allowed'
                      }
                  `}
                    title={`Step ${step}`}
                  />
                );
              })}
            </div>
          </div>

          {/* Content Area - No Scrolling */}
          <div className="px-8 py-6 pb-6">
            {/* Form Content */}
            <div className="space-y-6">
              <AnimatePresence mode="wait">
                {/* Step 1: Basic Information */}
                {currentStep === 1 && (
                  <motion.div
                    key="step1"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-5"
                  >
                    <div className="space-y-5">
                      {/* Company Name or LinkedIn URL Toggle */}
                      <div>
                        <div className="flex items-center justify-between mb-3">
                          <label className="flex items-center gap-2 text-white">
                            <Building2 size={18} className="text-[#39FF14]" />
                            Company Information
                          </label>
                          {/* Toggle Switch - Right Aligned */}
                          <div className="flex items-center gap-1 bg-white/10 rounded-full p-1 border border-white/20">
                            <button
                              onClick={() => updateField('companyInputType', 'name')}
                              className={`
                              px-4 py-1.5 rounded-full text-sm transition-all
                              ${(!formData.companyInputType || formData.companyInputType === 'name')
                                  ? 'bg-[#39FF14] text-black shadow-lg shadow-[#39FF14]/20'
                                  : 'text-gray-400 hover:text-white'
                                }
                            `}
                            >
                              Name
                            </button>
                            <button
                              onClick={() => updateField('companyInputType', 'linkedin')}
                              className={`
                              px-4 py-1.5 rounded-full text-sm transition-all
                              ${formData.companyInputType === 'linkedin'
                                  ? 'bg-[#39FF14] text-black shadow-lg shadow-[#39FF14]/20'
                                  : 'text-gray-400 hover:text-white'
                                }
                            `}
                            >
                              LinkedIn URL
                            </button>
                          </div>
                        </div>

                        {(!formData.companyInputType || formData.companyInputType === 'name') ? (
                          <input
                            type="text"
                            value={formData.companyName}
                            onChange={(e) => updateField('companyName', e.target.value)}
                            placeholder="e.g., Tech Corp, Startup Inc"
                            className="w-full px-6 py-3.5 bg-white/5 border border-zinc-800/50 rounded-2xl text-white placeholder-gray-500 focus:border-[#39FF14] focus:outline-none transition-all"
                          />
                        ) : (
                          <input
                            type="url"
                            value={formData.companyLinkedIn || ''}
                            onChange={(e) => updateField('companyLinkedIn', e.target.value)}
                            placeholder="e.g., https://www.linkedin.com/company/example"
                            className="w-full px-6 py-3.5 bg-white/5 border border-zinc-800/50 rounded-2xl text-white placeholder-gray-500 focus:border-[#39FF14] focus:outline-none transition-all"
                          />
                        )}
                      </div>

                      {/* Job Title */}
                      <div>
                        <label className="block text-white mb-3 flex items-center gap-2">
                          <Briefcase size={18} className="text-[#39FF14]" />
                          Job Title
                        </label>
                        <input
                          type="text"
                          value={formData.jobTitle}
                          onChange={(e) => updateField('jobTitle', e.target.value)}
                          placeholder="e.g., Senior Software Engineer, Product Manager"
                          className="w-full px-6 py-3.5 bg-white/5 border border-zinc-800/50 rounded-2xl text-white placeholder-gray-500 focus:border-[#39FF14] focus:outline-none transition-all"
                        />
                      </div>

                      {/* Industry */}
                      <div>
                        <label className="block text-white mb-3 flex items-center gap-2">
                          <Layers size={18} className="text-[#39FF14]" />
                          Industry / Sector
                        </label>
                        <div className="relative">
                          <select
                            value={formData.industry}
                            onChange={(e) => updateField('industry', e.target.value)}
                            className="w-full px-6 py-3.5 bg-white/5 border border-zinc-800/50 rounded-2xl text-white focus:border-[#39FF14] focus:outline-none transition-all appearance-none cursor-pointer"
                          >
                            <option value="" className="bg-[#1a1a1a]">Select industry...</option>
                            <option value="technology" className="bg-[#1a1a1a]">Technology</option>
                            <option value="finance" className="bg-[#1a1a1a]">Finance & Banking</option>
                            <option value="healthcare" className="bg-[#1a1a1a]">Healthcare</option>
                            <option value="consulting" className="bg-[#1a1a1a]">Consulting</option>
                            <option value="retail" className="bg-[#1a1a1a]">Retail & E-commerce</option>
                            <option value="manufacturing" className="bg-[#1a1a1a]">Manufacturing</option>
                            <option value="education" className="bg-[#1a1a1a]">Education</option>
                            <option value="media" className="bg-[#1a1a1a]">Media & Entertainment</option>
                            <option value="other" className="bg-[#1a1a1a]">Other</option>
                          </select>
                          {/* Dropdown Arrow */}
                          <div className="absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none">
                            <svg width="12" height="8" viewBox="0 0 12 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                              <path d="M1 1.5L6 6.5L11 1.5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                          </div>
                        </div>
                      </div>

                      {/* Experience Level - Separate Field */}
                      <div>
                        <label className="block text-white mb-3 flex items-center gap-2">
                          <Target size={18} className="text-[#39FF14]" />
                          Experience Level
                        </label>
                        <div className="flex flex-wrap gap-2">
                          {['Entry Level', 'Mid-Level', 'Senior', 'Lead', 'Executive', 'Other'].map((level) => (
                            <button
                              key={level}
                              onClick={() => updateField('experienceLevel', level)}
                              className={`
                              px-4 py-3 rounded-xl border-2 transition-all text-sm whitespace-nowrap
                              ${formData.experienceLevel === level
                                  ? 'bg-[#39FF14]/10 border-[#39FF14] text-[#39FF14]'
                                  : 'bg-white/5 border-white/10 text-white hover:border-white/30'
                                }
                            `}
                            >
                              {level}
                            </button>
                          ))}
                        </div>

                        {/* Show text input if "Other" is selected */}
                        {formData.experienceLevel === 'Other' && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            className="mt-4"
                          >
                            <input
                              type="text"
                              value={formData.customExperienceLevel || ''}
                              onChange={(e) => updateField('customExperienceLevel', e.target.value)}
                              placeholder="Please specify your experience level..."
                              className="w-full px-6 py-3.5 bg-white/5 border border-zinc-800/50 rounded-2xl text-white placeholder-gray-500 focus:border-[#39FF14] focus:outline-none transition-all"
                            />
                          </motion.div>
                        )}
                      </div>

                      {/* Experience Level - Free-form Gradient Slider */}
                      <div>
                        <label className="block text-white mb-3 flex items-center gap-2">
                          <Award size={18} className="text-[#39FF14]" />
                          Years of Experience
                        </label>

                        <div className="space-y-2">
                          {/* Slider */}
                          <div className="relative px-2">
                            <input
                              type="range"
                              min="0"
                              max="40"
                              step="1"
                              value={formData.yearsOfExperience || 0}
                              onChange={(e) => {
                                const years = parseInt(e.target.value);
                                updateField('yearsOfExperience', years);
                              }}
                              className="w-full h-3 rounded-full appearance-none cursor-pointer slider-experience"
                              style={{
                                background: `linear-gradient(to right, 
                                #1a3a1a 0%, 
                                #2d5a2d 20%, 
                                #39FF14 40%, 
                                #7FFF7F 60%, 
                                #BFFFBF 80%,
                                #E0FFE0 100%)`
                              }}
                            />

                            {/* Slider Thumb Styling */}
                            <style>{`
                            .slider-experience::-webkit-slider-thumb {
                              appearance: none;
                              width: 24px;
                              height: 24px;
                              border-radius: 50%;
                              background: ${(formData.yearsOfExperience || 0) <= 2 ? 'linear-gradient(135deg, #EF4444 0%, #DC2626 100%)' :
                                (formData.yearsOfExperience || 0) <= 5 ? 'linear-gradient(135deg, #F59E0B 0%, #D97706 100%)' :
                                  (formData.yearsOfExperience || 0) <= 10 ? 'linear-gradient(135deg, #EAB308 0%, #CA8A04 100%)' :
                                    'linear-gradient(135deg, #39FF14 0%, #2dd10f 100%)'
                              };
                              cursor: pointer;
                              border: 3px solid #000;
                              box-shadow: 0 0 20px ${(formData.yearsOfExperience || 0) <= 2 ? 'rgba(239, 68, 68, 0.6)' :
                                (formData.yearsOfExperience || 0) <= 5 ? 'rgba(245, 158, 11, 0.6)' :
                                  (formData.yearsOfExperience || 0) <= 10 ? 'rgba(234, 179, 8, 0.6)' :
                                    'rgba(57, 255, 20, 0.6)'
                              };
                            }
                            .slider-experience::-moz-range-thumb {
                              width: 24px;
                              height: 24px;
                              border-radius: 50%;
                              background: ${(formData.yearsOfExperience || 0) <= 2 ? 'linear-gradient(135deg, #EF4444 0%, #DC2626 100%)' :
                                (formData.yearsOfExperience || 0) <= 5 ? 'linear-gradient(135deg, #F59E0B 0%, #D97706 100%)' :
                                  (formData.yearsOfExperience || 0) <= 10 ? 'linear-gradient(135deg, #EAB308 0%, #CA8A04 100%)' :
                                    'linear-gradient(135deg, #39FF14 0%, #2dd10f 100%)'
                              };
                              cursor: pointer;
                              border: 3px solid #000;
                              box-shadow: 0 0 20px ${(formData.yearsOfExperience || 0) <= 2 ? 'rgba(239, 68, 68, 0.6)' :
                                (formData.yearsOfExperience || 0) <= 5 ? 'rgba(245, 158, 11, 0.6)' :
                                  (formData.yearsOfExperience || 0) <= 10 ? 'rgba(234, 179, 8, 0.6)' :
                                    'rgba(57, 255, 20, 0.6)'
                              };
                            }
                            .slider-salary::-webkit-slider-thumb {
                              appearance: none;
                              width: 24px;
                              height: 24px;
                              border-radius: 50%;
                              background: ${(formData.salaryAmount || 100000) <= 60000 ? 'linear-gradient(135deg, #EF4444 0%, #DC2626 100%)' :
                                (formData.salaryAmount || 100000) <= 100000 ? 'linear-gradient(135deg, #F59E0B 0%, #D97706 100%)' :
                                  (formData.salaryAmount || 100000) <= 200000 ? 'linear-gradient(135deg, #EAB308 0%, #CA8A04 100%)' :
                                    'linear-gradient(135deg, #39FF14 0%, #2dd10f 100%)'
                              };
                              cursor: pointer;
                              border: 3px solid #000;
                              box-shadow: 0 0 20px ${(formData.salaryAmount || 100000) <= 60000 ? 'rgba(239, 68, 68, 0.6)' :
                                (formData.salaryAmount || 100000) <= 100000 ? 'rgba(245, 158, 11, 0.6)' :
                                  (formData.salaryAmount || 100000) <= 200000 ? 'rgba(234, 179, 8, 0.6)' :
                                    'rgba(57, 255, 20, 0.6)'
                              };
                            }
                            .slider-salary::-moz-range-thumb {
                              width: 24px;
                              height: 24px;
                              border-radius: 50%;
                              background: ${(formData.salaryAmount || 100000) <= 60000 ? 'linear-gradient(135deg, #EF4444 0%, #DC2626 100%)' :
                                (formData.salaryAmount || 100000) <= 100000 ? 'linear-gradient(135deg, #F59E0B 0%, #D97706 100%)' :
                                  (formData.salaryAmount || 100000) <= 200000 ? 'linear-gradient(135deg, #EAB308 0%, #CA8A04 100%)' :
                                    'linear-gradient(135deg, #39FF14 0%, #2dd10f 100%)'
                              };
                              cursor: pointer;
                              border: 3px solid #000;
                              box-shadow: 0 0 20px ${(formData.salaryAmount || 100000) <= 60000 ? 'rgba(239, 68, 68, 0.6)' :
                                (formData.salaryAmount || 100000) <= 100000 ? 'rgba(245, 158, 11, 0.6)' :
                                  (formData.salaryAmount || 100000) <= 200000 ? 'rgba(234, 179, 8, 0.6)' :
                                    'rgba(57, 255, 20, 0.6)'
                              };
                            }
                          `}</style>
                          </div>

                          {/* Year Markers with inline value display */}
                          <div className="flex justify-between items-center text-xs px-1">
                            <span className="text-gray-500">0</span>
                            <span className="text-gray-500">10</span>
                            <span className={`
                            ${(formData.yearsOfExperience || 0) <= 2 ? 'text-red-500' :
                                (formData.yearsOfExperience || 0) <= 5 ? 'text-orange-500' :
                                  (formData.yearsOfExperience || 0) <= 10 ? 'text-yellow-500' :
                                    'text-[#39FF14]'
                              }
                          `}>
                              {formData.yearsOfExperience || 0} {formData.yearsOfExperience === 1 ? 'year' : 'years'}
                            </span>
                            <span className="text-gray-500">30</span>
                            <span className="text-gray-500">40+</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* Step 2: Compensation */}
                {currentStep === 2 && (
                  <motion.div
                    key="step2"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-5"
                  >
                    <div className="space-y-5">
                      {/* Base Salary - Slider */}
                      <div>
                        <div className="flex items-center justify-between mb-3">
                          <label className="flex items-center gap-2 text-white">
                            <DollarSign size={18} className="text-[#39FF14]" />
                            Base Salary (Annual)
                          </label>
                          <div className="relative">
                            <select
                              value={formData.currency}
                              onChange={(e) => updateField('currency', e.target.value)}
                              className="px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-white text-sm focus:border-[#39FF14] focus:outline-none transition-all appearance-none cursor-pointer pr-10"
                            >
                              <option value="USD" className="bg-[#1a1a1a]">USD</option>
                              <option value="EUR" className="bg-[#1a1a1a]">EUR</option>
                              <option value="GBP" className="bg-[#1a1a1a]">GBP</option>
                              <option value="CAD" className="bg-[#1a1a1a]">CAD</option>
                            </select>
                            {/* Dropdown Arrow */}
                            <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
                              <svg width="10" height="6" viewBox="0 0 12 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M1 1.5L6 6.5L11 1.5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                              </svg>
                            </div>
                          </div>
                        </div>

                        <div className="space-y-2">
                          {/* Salary Slider */}
                          <div className="relative px-2">
                            <input
                              type="range"
                              min="20000"
                              max="500000"
                              step="5000"
                              value={formData.salaryAmount || 100000}
                              onChange={(e) => {
                                const amount = parseInt(e.target.value);
                                updateField('salaryAmount', amount);
                                updateField('baseSalary', amount.toLocaleString());
                              }}
                              className="w-full h-3 rounded-full appearance-none cursor-pointer slider-salary"
                              style={{
                                background: `linear-gradient(to right, 
                                #1a3a1a 0%, 
                                #2d5a2d 20%, 
                                #39FF14 40%, 
                                #7FFF7F 60%, 
                                #BFFFBF 80%,
                                #E0FFE0 100%)`
                              }}
                            />

                            {/* Salary Slider Thumb Styling - Must be inline with salary slider */}
                            <style>{`
                            .slider-salary::-webkit-slider-thumb {
                              appearance: none;
                              width: 24px;
                              height: 24px;
                              border-radius: 50%;
                              background: ${(formData.salaryAmount || 100000) <= 60000 ? 'linear-gradient(135deg, #EF4444 0%, #DC2626 100%)' :
                                (formData.salaryAmount || 100000) <= 100000 ? 'linear-gradient(135deg, #F59E0B 0%, #D97706 100%)' :
                                  (formData.salaryAmount || 100000) <= 200000 ? 'linear-gradient(135deg, #EAB308 0%, #CA8A04 100%)' :
                                    'linear-gradient(135deg, #39FF14 0%, #2dd10f 100%)'
                              };
                              cursor: pointer;
                              border: 3px solid #000;
                              box-shadow: 0 0 20px ${(formData.salaryAmount || 100000) <= 60000 ? 'rgba(239, 68, 68, 0.6)' :
                                (formData.salaryAmount || 100000) <= 100000 ? 'rgba(245, 158, 11, 0.6)' :
                                  (formData.salaryAmount || 100000) <= 200000 ? 'rgba(234, 179, 8, 0.6)' :
                                    'rgba(57, 255, 20, 0.6)'
                              };
                            }
                            .slider-salary::-moz-range-thumb {
                              width: 24px;
                              height: 24px;
                              border-radius: 50%;
                              background: ${(formData.salaryAmount || 100000) <= 60000 ? 'linear-gradient(135deg, #EF4444 0%, #DC2626 100%)' :
                                (formData.salaryAmount || 100000) <= 100000 ? 'linear-gradient(135deg, #F59E0B 0%, #D97706 100%)' :
                                  (formData.salaryAmount || 100000) <= 200000 ? 'linear-gradient(135deg, #EAB308 0%, #CA8A04 100%)' :
                                    'linear-gradient(135deg, #39FF14 0%, #2dd10f 100%)'
                              };
                              cursor: pointer;
                              border: 3px solid #000;
                              box-shadow: 0 0 20px ${(formData.salaryAmount || 100000) <= 60000 ? 'rgba(239, 68, 68, 0.6)' :
                                (formData.salaryAmount || 100000) <= 100000 ? 'rgba(245, 158, 11, 0.6)' :
                                  (formData.salaryAmount || 100000) <= 200000 ? 'rgba(234, 179, 8, 0.6)' :
                                    'rgba(57, 255, 20, 0.6)'
                              };
                            }
                          `}</style>
                          </div>

                          {/* Salary Markers with inline value display */}
                          <div className="flex justify-between items-center text-xs px-1">
                            <span className="text-gray-500">$20K</span>
                            <span className="text-gray-500">$100K</span>
                            <span className={`
                            ${(formData.salaryAmount || 100000) <= 60000 ? 'text-red-500' :
                                (formData.salaryAmount || 100000) <= 100000 ? 'text-orange-500' :
                                  (formData.salaryAmount || 100000) <= 200000 ? 'text-yellow-500' :
                                    'text-[#39FF14]'
                              }
                          `}>
                              {formData.currency === 'USD' && '$'}
                              {formData.currency === 'EUR' && '€'}
                              {formData.currency === 'GBP' && '£'}
                              {formData.currency === 'CAD' && 'C$'}
                              {(formData.salaryAmount || 100000).toLocaleString()}
                            </span>
                            <span className="text-gray-500">$300K</span>
                            <span className="text-gray-500">$500K+</span>
                          </div>
                        </div>
                      </div>

                      {/* Bonus */}
                      <div>
                        <label className="block text-white mb-3 flex items-center gap-2">
                          <TrendingUp size={18} className="text-[#39FF14]" />
                          Annual Bonus (Optional)
                        </label>
                        <input
                          type="text"
                          value={formData.bonusAmount}
                          onChange={(e) => updateField('bonusAmount', e.target.value)}
                          placeholder="e.g., 20,000 or 15%"
                          className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-2xl text-white placeholder-gray-500 focus:border-[#39FF14] focus:outline-none transition-all"
                        />
                      </div>

                      {/* Equity */}
                      <div>
                        <label className="block text-white mb-3 flex items-center gap-2">
                          <Award size={18} className="text-[#39FF14]" />
                          Equity / Stock Options (Optional)
                        </label>
                        <input
                          type="text"
                          value={formData.equityOffered}
                          onChange={(e) => updateField('equityOffered', e.target.value)}
                          placeholder="e.g., 10,000 RSUs, 0.5% equity"
                          className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-2xl text-white placeholder-gray-500 focus:border-[#39FF14] focus:outline-none transition-all"
                        />
                      </div>

                      {/* Info Box */}
                      <div className="bg-[#39FF14]/5 border border-[#39FF14]/20 rounded-2xl p-6">
                        <p className="text-gray-300 text-sm">
                          💡 <span className="text-[#39FF14]">Pro Tip:</span> Include all forms of compensation for the most accurate negotiation strategy
                        </p>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* Step 3: Job Details */}
                {currentStep === 3 && (
                  <motion.div
                    key="step3"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-5"
                  >
                    <div className="space-y-5">
                      {/* Start Date */}
                      <div>
                        <label className="block text-white mb-3 flex items-center gap-2">
                          <Calendar size={18} className="text-[#39FF14]" />
                          Expected Start Date
                        </label>
                        <div className="relative">
                          <input
                            type="date"
                            value={formData.startDate}
                            onChange={(e) => updateField('startDate', e.target.value)}
                            className="w-full px-6 py-3.5 bg-white/5 border border-zinc-800/50 rounded-2xl text-white focus:border-[#39FF14] focus:outline-none transition-all
                            [&::-webkit-calendar-picker-indicator]:opacity-100 
                            [&::-webkit-calendar-picker-indicator]:cursor-pointer
                            [&::-webkit-calendar-picker-indicator]:filter-invert
                            [&::-webkit-calendar-picker-indicator]:brightness-50
                            [&::-webkit-calendar-picker-indicator]:hover:brightness-100"
                            style={{
                              colorScheme: 'dark'
                            }}
                          />
                        </div>
                      </div>

                      {/* Location */}
                      <div>
                        <label className="block text-white mb-3 flex items-center gap-2">
                          <MapPin size={18} className="text-[#39FF14]" />
                          Job Location
                        </label>
                        <input
                          type="text"
                          value={formData.location}
                          onChange={(e) => updateField('location', e.target.value)}
                          placeholder="e.g., San Francisco, CA or Remote"
                          className="w-full px-6 py-3.5 bg-white/5 border border-zinc-800/50 rounded-2xl text-white placeholder-gray-500 focus:border-[#39FF14] focus:outline-none transition-all"
                        />
                      </div>

                      {/* Work Arrangement */}
                      <div>
                        <label className="block text-white mb-3">
                          Work Arrangement
                        </label>
                        <div className="grid grid-cols-3 gap-4">
                          {['Remote', 'Hybrid', 'On-site'].map((arrangement) => (
                            <button
                              key={arrangement}
                              onClick={() => updateField('workArrangement', arrangement)}
                              className={`
                              px-6 py-4 rounded-2xl border-2 transition-all
                              ${formData.workArrangement === arrangement
                                  ? 'bg-[#39FF14]/10 border-[#39FF14] text-[#39FF14]'
                                  : 'bg-white/5 border-white/10 text-white hover:border-white/30'
                                }
                            `}
                            >
                              {arrangement}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* Step 4: Benefits */}
                {currentStep === 4 && (
                  <motion.div
                    key="step4"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-5"
                  >
                    <div className="space-y-5">
                      {/* Standard Benefits Checkboxes */}
                      <div className="space-y-4">
                        <label className="flex items-center gap-4 p-4 bg-white/5 border border-white/10 rounded-2xl cursor-pointer hover:bg-white/10 transition-all">
                          <input
                            type="checkbox"
                            checked={formData.healthInsurance}
                            onChange={(e) => updateField('healthInsurance', e.target.checked)}
                            className="w-5 h-5 rounded accent-[#39FF14]"
                          />
                          <span className="text-white">Health Insurance (Medical, Dental, Vision)</span>
                        </label>

                        <label className="flex items-center gap-4 p-4 bg-white/5 border border-white/10 rounded-2xl cursor-pointer hover:bg-white/10 transition-all">
                          <input
                            type="checkbox"
                            checked={formData.retirement401k}
                            onChange={(e) => updateField('retirement401k', e.target.checked)}
                            className="w-5 h-5 rounded accent-[#39FF14]"
                          />
                          <span className="text-white">401(k) / Retirement Plan</span>
                        </label>
                      </div>

                      {/* PTO */}
                      <div>
                        <label className="block text-white mb-3">
                          Paid Time Off (PTO)
                        </label>
                        <input
                          type="text"
                          value={formData.pto}
                          onChange={(e) => updateField('pto', e.target.value)}
                          placeholder="e.g., 20 days, Unlimited"
                          className="w-full px-6 py-3.5 bg-white/5 border border-zinc-800/50 rounded-2xl text-white placeholder-gray-500 focus:border-[#39FF14] focus:outline-none transition-all"
                        />
                      </div>

                      {/* Other Benefits */}
                      <div>
                        <label className="text-gray-400 text-sm mb-3 block">
                          Other Benefits (Optional)
                        </label>
                        <div className="backdrop-blur-2xl bg-white/[0.03] rounded-2xl border border-white/10 overflow-hidden">
                          {/* Text Input Area */}
                          <textarea
                            value={formData.otherBenefits}
                            onChange={(e) => updateField('otherBenefits', e.target.value)}
                            placeholder="Add any additional benefits like learning budget, gym membership, phone reimbursement..."
                            rows={3}
                            className="w-full px-6 py-4 bg-transparent text-white placeholder-gray-500 focus:outline-none resize-none"
                          />

                          {/* Action Bar */}
                          <div className="px-4 py-3 border-t border-white/10 flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              {/* Voice Button */}
                              <button
                                type="button"
                                onClick={() => {
                                  setIsRecordingBenefits(!isRecordingBenefits);
                                  if (!isRecordingBenefits) {
                                    // Mock: Start recording
                                    setTimeout(() => {
                                      updateField('otherBenefits', formData.otherBenefits + (formData.otherBenefits ? ', ' : '') + 'Learning budget, gym membership');
                                      setIsRecordingBenefits(false);
                                    }, 2000);
                                  }
                                }}
                                className={`
                                flex items-center gap-2 px-4 py-2 rounded-xl transition-all
                                ${isRecordingBenefits
                                    ? 'bg-red-500/20 text-red-400 border border-red-500/50'
                                    : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white border border-white/10'
                                  }
                              `}
                              >
                                <Mic size={16} />
                                <span className="text-sm">{isRecordingBenefits ? 'Recording...' : 'Voice'}</span>
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* Step 5: Resume & Job Description */}
                {currentStep === 5 && (
                  <motion.div
                    key="step5"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-5"
                  >
                    {/* Resume Section */}
                    <div className="space-y-3">
                      <div className="flex items-center justify-between mb-3">
                        <label className="flex items-center gap-2 text-white">
                          <FileText size={18} className="text-[#39FF14]" />
                          Your Resume
                        </label>
                        {/* Toggle Switch - Right Aligned */}
                        <div className="flex items-center gap-1 bg-white/10 rounded-full p-1 border border-white/20">
                          <button
                            type="button"
                            onClick={() => updateField('resumeInputType', 'upload')}
                            className={`
                            px-4 py-1.5 rounded-full text-sm transition-all
                            ${(!formData.resumeInputType || formData.resumeInputType === 'upload')
                                ? 'bg-[#39FF14] text-black shadow-lg shadow-[#39FF14]/20'
                                : 'text-gray-400 hover:text-white'
                              }
                          `}
                          >
                            Upload
                          </button>
                          <button
                            type="button"
                            onClick={() => updateField('resumeInputType', 'manual')}
                            className={`
                            px-4 py-1.5 rounded-full text-sm transition-all
                            ${formData.resumeInputType === 'manual'
                                ? 'bg-[#39FF14] text-black shadow-lg shadow-[#39FF14]/20'
                                : 'text-gray-400 hover:text-white'
                              }
                          `}
                          >
                            Manual
                          </button>
                        </div>
                      </div>

                      {/* Upload Area */}
                      {(formData.resumeInputType === 'upload' || !formData.resumeInputType) && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          className="relative"
                        >
                          <input
                            type="file"
                            id="resume-upload"
                            accept=".pdf,.doc,.docx"
                            onChange={(e) => {
                              const file = e.target.files?.[0];
                              if (file) {
                                updateField('resumeFile', file);
                                updateField('resumeFileName', file.name);
                              }
                            }}
                            className="hidden"
                          />
                          <label
                            htmlFor="resume-upload"
                            className={`
                            block w-full px-4 py-5 border-2 border-dashed rounded-xl cursor-pointer transition-all
                            ${formData.resumeFileName
                                ? 'border-[#39FF14]/50 bg-[#39FF14]/5'
                                : 'border-white/20 bg-white/5 hover:border-[#39FF14]/30 hover:bg-white/10'
                              }
                          `}
                          >
                            <div className="flex flex-col items-center gap-2">
                              {formData.resumeFileName ? (
                                <>
                                  <div className="w-10 h-10 rounded-lg bg-[#39FF14]/20 flex items-center justify-center">
                                    <FileText size={20} className="text-[#39FF14]" />
                                  </div>
                                  <div className="text-center">
                                    <p className="text-white text-sm">{formData.resumeFileName}</p>
                                    <button
                                      type="button"
                                      onClick={(e) => {
                                        e.preventDefault();
                                        e.stopPropagation();
                                        updateField('resumeFile', undefined);
                                        updateField('resumeFileName', undefined);
                                      }}
                                      className="mt-1 text-xs text-gray-400 hover:text-white transition-all underline"
                                    >
                                      Remove
                                    </button>
                                  </div>
                                </>
                              ) : (
                                <>
                                  <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center">
                                    <Upload size={20} className="text-gray-400" />
                                  </div>
                                  <div className="text-center">
                                    <p className="text-white text-sm">Drop resume or click to browse</p>
                                    <p className="text-gray-400 text-xs">PDF, DOC, or DOCX</p>
                                  </div>
                                </>
                              )}
                            </div>
                          </label>
                        </motion.div>
                      )}

                      {/* Manual Skills Input */}
                      {formData.resumeInputType === 'manual' && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                        >
                          <textarea
                            value={formData.criticalSkills || ''}
                            onChange={(e) => updateField('criticalSkills', e.target.value)}
                            placeholder="List your key skills&#10;e.g., JavaScript, React, Node.js, Team Leadership..."
                            rows={4}
                            className="w-full px-5 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:border-[#39FF14] focus:outline-none transition-all resize-none text-sm"
                          />
                        </motion.div>
                      )}
                    </div>

                    {/* Divider */}
                    <div className="border-t border-white/10" />

                    {/* Job Description Section */}
                    <div className="space-y-3">
                      <div className="flex items-center justify-between mb-3">
                        <label className="flex items-center gap-2 text-white">
                          <Briefcase size={18} className="text-[#39FF14]" />
                          Job Description <span className="text-gray-400 text-sm font-normal ml-1">(Optional)</span>
                        </label>
                        {/* Toggle Switch - Right Aligned */}
                        <div className="flex items-center gap-1 bg-white/10 rounded-full p-1 border border-white/20">
                          <button
                            type="button"
                            onClick={() => updateField('jobDescInputType', 'upload')}
                            className={`
                            px-4 py-1.5 rounded-full text-sm transition-all
                            ${(!formData.jobDescInputType || formData.jobDescInputType === 'upload')
                                ? 'bg-[#39FF14] text-black shadow-lg shadow-[#39FF14]/20'
                                : 'text-gray-400 hover:text-white'
                              }
                          `}
                          >
                            Upload
                          </button>
                          <button
                            type="button"
                            onClick={() => updateField('jobDescInputType', 'manual')}
                            className={`
                            px-4 py-1.5 rounded-full text-sm transition-all
                            ${formData.jobDescInputType === 'manual'
                                ? 'bg-[#39FF14] text-black shadow-lg shadow-[#39FF14]/20'
                                : 'text-gray-400 hover:text-white'
                              }
                          `}
                          >
                            Manual
                          </button>
                        </div>
                      </div>

                      {/* Upload Area */}
                      {(formData.jobDescInputType === 'upload' || !formData.jobDescInputType) && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          className="relative"
                        >
                          <input
                            type="file"
                            id="job-desc-upload"
                            accept=".pdf,.doc,.docx,.txt"
                            onChange={(e) => {
                              const file = e.target.files?.[0];
                              if (file) {
                                updateField('jobDescInputType', 'upload');
                                updateField('jobDescFile', file);
                                updateField('jobDescFileName', file.name);
                              }
                            }}
                            className="hidden"
                          />
                          <label
                            htmlFor="job-desc-upload"
                            className={`
                            block w-full px-4 py-5 border-2 border-dashed rounded-xl cursor-pointer transition-all
                            ${formData.jobDescFileName
                                ? 'border-[#39FF14]/50 bg-[#39FF14]/5'
                                : 'border-white/20 bg-white/5 hover:border-[#39FF14]/30 hover:bg-white/10'
                              }
                          `}
                          >
                            <div className="flex flex-col items-center gap-2">
                              {formData.jobDescFileName ? (
                                <>
                                  <div className="w-10 h-10 rounded-lg bg-[#39FF14]/20 flex items-center justify-center">
                                    <FileText size={20} className="text-[#39FF14]" />
                                  </div>
                                  <div className="text-center">
                                    <p className="text-white text-sm">{formData.jobDescFileName}</p>
                                    <button
                                      type="button"
                                      onClick={(e) => {
                                        e.preventDefault();
                                        e.stopPropagation();
                                        updateField('jobDescFile', undefined);
                                        updateField('jobDescFileName', undefined);
                                      }}
                                      className="mt-1 text-xs text-gray-400 hover:text-white transition-all underline"
                                    >
                                      Remove
                                    </button>
                                  </div>
                                </>
                              ) : (
                                <>
                                  <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center">
                                    <Upload size={20} className="text-gray-400" />
                                  </div>
                                  <div className="text-center">
                                    <p className="text-white text-sm">Drop job description or click to browse</p>
                                    <p className="text-gray-400 text-xs">PDF, DOC, DOCX, or TXT</p>
                                  </div>
                                </>
                              )}
                            </div>
                          </label>
                        </motion.div>
                      )}

                      {/* Manual Text Input */}
                      {formData.jobDescInputType === 'manual' && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                        >
                          <textarea
                            value={formData.jobDescription || ''}
                            onChange={(e) => updateField('jobDescription', e.target.value)}
                            placeholder="Paste the job description here&#10;Include responsibilities, requirements, etc..."
                            rows={5}
                            className="w-full px-5 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:border-[#39FF14] focus:outline-none transition-all resize-none text-sm"
                          />
                        </motion.div>
                      )}
                    </div>

                    {/* Helper Text */}
                    <div className="p-2.5 bg-[#39FF14]/5 border border-[#39FF14]/20 rounded-lg">
                      <p className="text-gray-400 text-xs">
                        💡 <span className="text-white">Why we need this:</span> Helps our AI craft personalized negotiation strategies based on your qualifications.
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Navigation Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="flex gap-4 mt-8"
              >
                <button
                  onClick={handleBack}
                  className="px-8 py-3.5 bg-white/5 border border-zinc-800/50 rounded-2xl text-white hover:bg-white/10 transition-all flex items-center gap-2"
                >
                  <ArrowLeft size={20} />
                  {currentStep === 1 ? 'Cancel' : 'Back'}
                </button>

                <button
                  onClick={handleNext}
                  disabled={!isStepValid() || isProcessing}
                  className={`
                  flex-1 px-8 py-4 rounded-2xl font-medium transition-all flex items-center justify-center gap-2
                  ${isStepValid()
                      ? 'bg-[#39FF14] text-black hover:bg-[#2dd10f] shadow-[0_0_30px_rgba(57,255,20,0.3)]'
                      : 'bg-white/5 text-gray-500 cursor-not-allowed'
                    }
                `}
                >
                  {currentStep === totalSteps ? (
                    <>
                      {isProcessing ? 'Processing...' : 'Complete'} <Check size={20} />
                    </>
                  ) : (
                    <>
                      Continue <ArrowRight size={20} />
                    </>
                  )}
                </button>
              </motion.div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Voice Input Modal */}
      <VoiceInputModal
        isListening={isListening}
        transcript={voiceTranscript}
        targetField={activeVoiceField ? String(activeVoiceField) : undefined}
        onClose={isGlobalVoiceMode ? stopGlobalVoice : stopFieldVoice}
      />

      {/* Processing Animation */}
      <ProcessingAnimation
        isProcessing={isProcessing}
        message="Analyzing your documents..."
      />
    </motion.div>
  );
}