import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'motion/react';
import { AuthProvider, useAuth } from './lib/auth';
import { SignupPage } from './components/auth/SignupPage';
import { LoginPage } from './components/auth/LoginPage';
import { ForgotPasswordPage } from './components/auth/ForgotPasswordPage';
import { PasswordResetPage } from './components/auth/PasswordResetPage';
import { EmailVerificationPage } from './components/auth/EmailVerificationPage';
import { GoogleAccountSelection } from './components/auth/GoogleAccountSelection';
import { LinkedInAuthorization } from './components/auth/LinkedInAuthorization';
import { ProfileCompletion } from './components/auth/ProfileCompletion';
import { Settings } from './components/Settings';
import { LandingPage } from './components/LandingPage';
import { Dashboard } from './components/Dashboard';
import { JobOfferForm } from './components/JobOfferForm';
import { SpecialCircumstancesV2 } from './components/SpecialCircumstancesV2';
import { NegotiationCommandCenter } from './components/NegotiationCommandCenter';
import { ExecutionStrategy } from './components/ExecutionStrategy';
import { CoachMode } from './components/CoachMode';
import { LogoShowcase } from './components/LogoShowcase';
import { ObjectionSimulatorCoach } from './pages/ObjectionSimulatorCoach';
import { LogoShowcaseV2 } from './components/LogoShowcaseV2';
import { LogoFinal } from './components/LogoFinal';
import { profileService, UserProfile } from './lib/profileService';
import { negotiationsService, Negotiation } from './lib/negotiationsService';
import { Toaster } from 'sonner';

type Screen =
  | 'landing'
  | 'signup'
  | 'login'
  | 'forgot-password'
  | 'password-reset'
  | 'email-verification'
  | 'google-account-selection'
  | 'linkedin-authorization'
  | 'profile-completion'
  | 'dashboard'
  | 'intake'
  | 'voice'
  | 'circumstances'
  | 'snapshot'
  | 'strategy'
  | 'practice-simulator'
  | 'settings'
  | 'logos';

function AppContent() {
  const { user, loading, signOut } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [currentScreen, setCurrentScreen] = useState<Screen>('landing');
  const [selectedMode, setSelectedMode] = useState<'upload' | 'voice' | null>(null);
  const [userEmail, setUserEmail] = useState('');
  const [socialLoginProvider, setSocialLoginProvider] = useState<'Google' | 'LinkedIn' | null>(null);
  const [socialUserInfo, setSocialUserInfo] = useState<any>(null);
  const [userData, setUserData] = useState<any>(null);

  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [negotiations, setNegotiations] = useState<Negotiation[]>([]);
  const [currentNegotiationId, setCurrentNegotiationId] = useState<string | null>(null);
  const [jobOfferData, setJobOfferData] = useState<any>(null);
  const [specialCircumstancesData, setSpecialCircumstancesData] = useState<any>(null);
  const [loadingData, setLoadingData] = useState(false);

  const protectedScreens: Screen[] = ['dashboard', 'intake', 'circumstances', 'snapshot', 'strategy', 'practice-simulator', 'settings'];

  const requiresProfileCompletion = (screen: Screen): boolean => {
    return protectedScreens.includes(screen);
  };

  useEffect(() => {
    const fetchUserData = async () => {
      if (!loading && user) {
        setLoadingData(true);

        let profile = null;
        let retries = 0;
        const maxRetries = 3;

        while (retries < maxRetries && !profile) {
          const { data, error } = await profileService.fetchUserProfile(user.id);

          if (error) {
            console.error('Error fetching profile:', error);
            break;
          }

          if (data) {
            profile = data;
            break;
          }

          retries++;
          if (retries < maxRetries) {
            await new Promise(resolve => setTimeout(resolve, 500));
          }
        }

        if (!profile && user.email) {
          const fullName = user.user_metadata?.full_name || user.user_metadata?.name;
          const provider = user.app_metadata?.provider || 'email';

          const { data: createdProfile, error: createError } = await profileService.ensureProfileExists(
            user.id,
            user.email,
            fullName,
            provider
          );

          if (createError) {
            console.error('Error creating profile:', createError);
          } else {
            profile = createdProfile;
          }
        }

        setUserProfile(profile);

        const { data: userNegotiations, error: negotiationsError } = await negotiationsService.fetchUserNegotiations(user.id);
        if (negotiationsError) {
          console.error('Error fetching negotiations:', negotiationsError);
        } else {
          setNegotiations(userNegotiations || []);
        }

        setLoadingData(false);

        const unauthenticatedScreens: Screen[] = ['landing', 'login', 'signup'];
        const isProfileIncomplete = !profileService.isProfileComplete(profile);

        if (unauthenticatedScreens.includes(currentScreen)) {
          if (isProfileIncomplete) {
            setCurrentScreen('profile-completion');
          } else {
            setCurrentScreen('dashboard');
          }
        } else if (requiresProfileCompletion(currentScreen) && isProfileIncomplete) {
          setCurrentScreen('profile-completion');
        }
      }
    };

    fetchUserData();
  }, [user, loading]);

  // Persist current negotiation state to localStorage
  useEffect(() => {
    if (currentNegotiationId) {
      localStorage.setItem('currentNegotiationId', currentNegotiationId);
      localStorage.setItem('currentScreen', currentScreen);
    } else {
      localStorage.removeItem('currentNegotiationId');
      localStorage.removeItem('currentScreen');
    }
  }, [currentNegotiationId, currentScreen]);

  // Restore negotiation state from localStorage on mount
  useEffect(() => {
    const restoreNegotiationState = async () => {
      if (!user || loadingData) return;

      const savedNegotiationId = localStorage.getItem('currentNegotiationId');
      const savedScreen = localStorage.getItem('currentScreen') as Screen | null;

      if (savedNegotiationId && savedScreen && savedScreen !== 'dashboard') {
        const { data: negotiation, error } = await negotiationsService.getNegotiationById(savedNegotiationId);

        if (!error && negotiation) {
          setCurrentNegotiationId(savedNegotiationId);
          setJobOfferData(negotiation.job_offer_data);
          setSpecialCircumstancesData(negotiation.special_circumstances_data);
          setCurrentScreen(savedScreen);
        } else {
          // If negotiation not found, clear localStorage
          localStorage.removeItem('currentNegotiationId');
          localStorage.removeItem('currentScreen');
        }
      }
    };

    restoreNegotiationState();
  }, [user, loadingData]);

  // Sync URL with current screen
  useEffect(() => {
    const screenToPath: Record<Screen, string> = {
      'landing': '/',
      'signup': '/signup',
      'login': '/login',
      'forgot-password': '/forgot-password',
      'password-reset': '/reset-password',
      'email-verification': '/verify-email',
      'google-account-selection': '/auth/google',
      'linkedin-authorization': '/auth/linkedin',
      'profile-completion': '/profile/complete',
      'dashboard': '/dashboard',
      'intake': currentNegotiationId ? `/negotiations/${currentNegotiationId}/intake` : '/dashboard',
      'circumstances': currentNegotiationId ? `/negotiations/${currentNegotiationId}/circumstances` : '/dashboard',
      'snapshot': currentNegotiationId ? `/negotiations/${currentNegotiationId}/snapshot` : '/dashboard',
      'strategy': currentNegotiationId ? `/negotiations/${currentNegotiationId}/strategy` : '/dashboard',
      'practice-simulator': currentNegotiationId ? `/negotiations/${currentNegotiationId}/practice` : '/dashboard',
      'settings': '/settings',
      'voice': '/voice',
      'logos': '/logos',
    };

    const newPath = screenToPath[currentScreen];
    if (newPath && location.pathname !== newPath) {
      navigate(newPath, { replace: true });
    }
  }, [currentScreen, currentNegotiationId, navigate, location.pathname]);

  // Restore screen from URL on mount
  useEffect(() => {
    const pathToScreen: Record<string, Screen> = {
      '/': 'landing',
      '/signup': 'signup',
      '/login': 'login',
      '/forgot-password': 'forgot-password',
      '/reset-password': 'password-reset',
      '/verify-email': 'email-verification',
      '/auth/google': 'google-account-selection',
      '/auth/linkedin': 'linkedin-authorization',
      '/profile/complete': 'profile-completion',
      '/dashboard': 'dashboard',
      '/settings': 'settings',
      '/voice': 'voice',
      '/logos': 'logos',
    };

    // Check for negotiation routes
    const negotiationMatch = location.pathname.match(/^\/negotiations\/([^/]+)\/(.+)$/);
    if (negotiationMatch) {
      const [, id, subpath] = negotiationMatch;
      const subpathToScreen: Record<string, Screen> = {
        'intake': 'intake',
        'circumstances': 'circumstances',
        'snapshot': 'snapshot',
        'strategy': 'strategy',
        'practice': 'practice-simulator',
      };

      const screen = subpathToScreen[subpath];
      if (screen && id) {
        setCurrentNegotiationId(id);
        setCurrentScreen(screen);
        return;
      }
    }

    const screen = pathToScreen[location.pathname];
    if (screen && screen !== currentScreen) {
      setCurrentScreen(screen);
    }
  }, []); // Only run on mount


  const handleGetStarted = () => {
    setCurrentScreen('login');
  };

  const handleSignupSuccess = (email: string) => {
    setUserEmail(email);
  };

  const handleLoginSuccess = () => {
  };

  const handleEmailVerified = () => {
    setCurrentScreen('dashboard');
  };

  const handlePasswordResetSuccess = () => {
    setCurrentScreen('login');
  };

  const handleSwitchToLogin = () => {
    setCurrentScreen('login');
  };

  const handleSwitchToSignup = () => {
    setCurrentScreen('signup');
  };

  const handleForgotPassword = () => {
    setCurrentScreen('forgot-password');
  };

  const handleBackToLogin = () => {
    setCurrentScreen('login');
  };

  // Social login handlers
  const handleSocialLogin = (provider: 'Google' | 'LinkedIn') => {
    setSocialLoginProvider(provider);
    if (provider === 'Google') {
      setCurrentScreen('google-account-selection');
    } else {
      setCurrentScreen('linkedin-authorization');
    }
  };

  const handleGoogleAccountSelect = (account: any) => {
    setSocialUserInfo(account);
    setCurrentScreen('profile-completion');
  };

  const handleLinkedInAuthorize = (userInfo: any) => {
    setSocialUserInfo(userInfo);
    setCurrentScreen('profile-completion');
  };

  const handleProfileComplete = async (profileData: any) => {
    setUserData(profileData);

    if (user) {
      const { data: updatedProfile } = await profileService.fetchUserProfile(user.id);
      if (updatedProfile) {
        setUserProfile(updatedProfile);

        if (profileService.isProfileComplete(updatedProfile)) {
          setCurrentScreen('dashboard');
        }
      }
    }
  };

  const handleBackToSignup = () => {
    setCurrentScreen('signup');
  };

  const handleStartNegotiation = async () => {
    if (!user) return;

    const { data: newNegotiation, error } = await negotiationsService.createNegotiation(user.id, {
      title: 'Untitled Position',
      company: 'Unknown Company',
      status: 'draft',
      last_screen: 'intake',
    });

    if (error) {
      console.error('Error creating negotiation:', error);
      return;
    }

    if (newNegotiation) {
      setCurrentNegotiationId(newNegotiation.id);
      setNegotiations([newNegotiation, ...negotiations]);
      setJobOfferData(null);
      setSpecialCircumstancesData(null);
      setCurrentScreen('intake');
    }
  };

  const handleCloseNegotiation = () => {
    setCurrentNegotiationId(null);
    setJobOfferData(null);
    setSpecialCircumstancesData(null);
    localStorage.removeItem('currentNegotiationId');
    localStorage.removeItem('currentScreen');
    setCurrentScreen('dashboard');
  };

  const handleNavigateToDashboard = () => {
    // Just navigate, don't clear data - allows resuming after visiting other sections
    setCurrentScreen('dashboard');
  };

  const handleJobOfferDataSave = async (data: any) => {
    setJobOfferData(data);

    if (!currentNegotiationId || !user) return;

    const title = data?.jobTitle || 'Untitled Position';
    const company = data?.companyName || 'Unknown Company';
    const status = negotiationsService.determineStatus(data, specialCircumstancesData);

    const { data: updated, error } = await negotiationsService.updateNegotiation(currentNegotiationId, {
      title,
      company,
      status,
      last_screen: 'intake',
      job_offer_data: data,
      special_circumstances_data: specialCircumstancesData,
    });

    if (error) {
      console.error('Error updating negotiation:', error);
      return;
    }

    if (updated) {
      setNegotiations(negotiations.map((n) => (n.id === updated.id ? updated : n)));
    }
  };

  const handleSpecialCircumstancesDataSave = async (data: any) => {
    setSpecialCircumstancesData(data);

    if (!currentNegotiationId || !user) return;

    const status = negotiationsService.determineStatus(jobOfferData, data);

    const { data: updated, error } = await negotiationsService.updateNegotiation(currentNegotiationId, {
      status,
      last_screen: 'circumstances',
      job_offer_data: jobOfferData,
      special_circumstances_data: data,
    });

    if (error) {
      console.error('Error updating negotiation:', error);
      return;
    }

    if (updated) {
      setNegotiations(negotiations.map((n) => (n.id === updated.id ? updated : n)));
    }
  };

  const handleSaveAndClose = async (formData?: any, circumstancesData?: any) => {
    console.log('💾 App.tsx: handleSaveAndClose called with:', {
      hasFormData: !!formData,
      hasCircumstancesData: !!circumstancesData,
      formDataKeys: formData ? Object.keys(formData) : [],
      jobTitle: formData?.jobTitle,
      companyName: formData?.companyName,
    });

    const dataToSave = formData || jobOfferData;
    const circumstancesToSave = circumstancesData || specialCircumstancesData;

    if (formData) {
      setJobOfferData(formData);
    }
    if (circumstancesData) {
      setSpecialCircumstancesData(circumstancesData);
    }

    if (currentNegotiationId && user) {
      // Only update database if we have meaningful data to save
      if (dataToSave && (dataToSave.jobTitle || dataToSave.companyName)) {
        const title = dataToSave.jobTitle || jobOfferData?.jobTitle || 'Untitled Position';
        const company = dataToSave.companyName || jobOfferData?.companyName || 'Unknown Company';
        const status = negotiationsService.determineStatus(dataToSave, circumstancesToSave);

        console.log('💾 Updating negotiation in database:', {
          negotiationId: currentNegotiationId,
          title,
          company,
          status,
        });

        const { data: updated, error } = await negotiationsService.updateNegotiation(currentNegotiationId, {
          title,
          company,
          status,
          last_screen: currentScreen,
          job_offer_data: dataToSave,
          special_circumstances_data: circumstancesToSave,
        });

        if (error) {
          console.error('❌ Error updating negotiation:', error);
        } else if (updated) {
          console.log('✅ Negotiation updated successfully');
          setNegotiations(negotiations.map((n) => (n.id === updated.id ? updated : n)));
        }
      } else {
        console.warn('⚠️  Skipping database update - no meaningful data to save');
        console.warn('   dataToSave:', dataToSave);
      }
    }

    // Close the negotiation and clear localStorage
    handleCloseNegotiation();
  };

  const handleDeleteNegotiation = async (negotiationId: string) => {
    const { error } = await negotiationsService.deleteNegotiation(negotiationId);

    if (error) {
      console.error('Error deleting negotiation:', error);
      return;
    }

    setNegotiations(negotiations.filter((n) => n.id !== negotiationId));
  };

  const handleResumeNegotiation = async (negotiationId: string, lastScreen: string) => {
    const { data: negotiation, error } = await negotiationsService.getNegotiationById(negotiationId);

    if (error || !negotiation) {
      console.error('Error fetching negotiation:', error);
      return;
    }

    setCurrentNegotiationId(negotiationId);
    setJobOfferData(negotiation.job_offer_data);
    setSpecialCircumstancesData(negotiation.special_circumstances_data);

    // Check if both forms are complete
    const hasJobOfferData = negotiation.job_offer_data &&
      negotiation.job_offer_data.companyName &&
      negotiation.job_offer_data.jobTitle;

    const hasCircumstancesData = negotiation.special_circumstances_data &&
      Object.keys(negotiation.special_circumstances_data).length > 0;

    // If both forms complete, go to snapshot
    if (hasJobOfferData && hasCircumstancesData) {
      setCurrentScreen('snapshot');
      return;
    }

    // If we're resuming to intake, check if intake is actually done
    if (lastScreen === 'intake') {
      const nextStep = calculateNextStep(negotiation.job_offer_data);
      if (nextStep === 6) {
        setCurrentScreen('circumstances');
        return;
      }
    }

    setCurrentScreen(lastScreen as Screen);
  };

  const handleViewCompletedNegotiation = async (negotiationId: string) => {
    const { data: negotiation, error } = await negotiationsService.getNegotiationById(negotiationId);

    if (error || !negotiation) {
      console.error('Error fetching negotiation:', error);
      return;
    }

    setCurrentNegotiationId(negotiationId);
    setJobOfferData(negotiation.job_offer_data);
    setSpecialCircumstancesData(negotiation.special_circumstances_data);
    setCurrentScreen('snapshot');
  };

  const handleJobOfferFormComplete = async (data: any) => {
    setJobOfferData(data);

    if (currentNegotiationId && user) {
      const title = data?.jobTitle || 'Untitled Position';
      const company = data?.companyName || 'Unknown Company';
      const status = negotiationsService.determineStatus(data, specialCircumstancesData);

      const { data: updated, error } = await negotiationsService.updateNegotiation(currentNegotiationId, {
        title,
        company,
        status,
        last_screen: 'intake',
        job_offer_data: data,
        special_circumstances_data: specialCircumstancesData,
      });

      if (error) {
        console.error('Error updating negotiation:', error);
      } else if (updated) {
        setNegotiations(negotiations.map((n) => (n.id === updated.id ? updated : n)));
      }
    }

    setCurrentScreen('circumstances');
  };

  const handleModeSelect = (mode: 'upload' | 'voice') => {
    setSelectedMode(mode);
    if (mode === 'voice') {
      setCurrentScreen('voice');
    } else {
      // After upload, go to special circumstances
      setCurrentScreen('circumstances');
    }
  };

  const handleVoiceComplete = () => {
    setCurrentScreen('circumstances');
  };

  const handleCircumstancesComplete = async (data?: any) => {
    if (data) {
      setSpecialCircumstancesData(data);
    }

    if (currentNegotiationId && user) {
      const circumstancesData = data || specialCircumstancesData;
      const status = negotiationsService.determineStatus(jobOfferData, circumstancesData);

      const { data: updated, error } = await negotiationsService.updateNegotiation(currentNegotiationId, {
        status,
        last_screen: 'circumstances',
        special_circumstances_data: circumstancesData,
      });

      if (error) {
        console.error('Error updating negotiation:', error);
      } else if (updated) {
        setNegotiations(negotiations.map((n) => (n.id === updated.id ? updated : n)));
      }
    }

    setCurrentScreen('snapshot');
  };

  const handleViewStrategy = () => {
    setCurrentScreen('strategy');
  };

  const handleStartCoach = () => {
    setCurrentScreen('practice-simulator');
  };

  const handleBackToIntake = () => {
    setCurrentScreen('intake');
  };

  const handleBackToSnapshot = () => {
    setCurrentScreen('snapshot');
  };

  const handleBackToCircumstances = () => {
    setCurrentScreen('circumstances');
  };

  const handleSettingsClick = () => {
    setCurrentScreen('settings');
  };

  const handleLogout = async () => {
    await signOut();
    setCurrentScreen('landing');
  };

  const handleHackToDashboard = () => {
    setCurrentScreen('dashboard');
  };

  if (loading || loadingData) {
    return (
      <div className="min-h-screen bg-[#050505] flex items-center justify-center">
        <div className="text-white text-xl">Loading...</div>
      </div>
    );
  }

  const userInitials = profileService.getInitials(userProfile?.full_name);
  const userFirstName = profileService.getFirstName(userProfile?.full_name);

  const calculateNextStep = (data: any): number => {
    if (!data) return 1;

    // Step 1: Company Info
    const hasStep1 = (data.companyName || data.companyLinkedIn) && data.jobTitle && data.industry && data.experienceLevel;
    if (!hasStep1) return 1;

    // Step 2: Compensation
    // baseSalary usually has a default '100,000' in the initial state, 
    // but if we are resuming we check if it was actually touched or saved.
    const hasStep2 = data.baseSalary && data.salaryAmount;
    if (!hasStep2) return 2;

    // Step 3: Job Details
    const hasStep3 = data.location && data.workArrangement;
    if (!hasStep3) return 3;

    // Step 4: Benefits (All optional, so we skip directly to checking step 5 if we want)
    // However, if they haven't touched step 4 but step 3 is done, they should land on 4.
    // If we want to be safe, we check if step 3 is done and return 4.
    // But since benefits are optional, many users might skip 4.
    // Let's check if step 2 and 3 are done, then land on 4.

    // We'll return 4 if 1, 2, 3 are done.

    // Step 5: Resume & Job Description
    const hasStep5 = data.resumeFileName || data.resumeFile || data.criticalSkills;

    if (hasStep5) return 5; // Stay on 5 if they have a resume but want to complete/upload job desc

    // If steps 1-3 are done, they should be on at least step 4
    return 4;
  };

  return (
    <div className="min-h-screen bg-[#050505]">
      <Toaster position="top-right" richColors />
      <AnimatePresence mode="wait">
        {currentScreen === 'landing' && (
          <LandingPage
            key="landing"
            onGetStarted={handleGetStarted}
            onHackToDashboard={handleHackToDashboard}
          />
        )}

        {currentScreen === 'signup' && (
          <SignupPage
            key="signup"
            onSignupSuccess={handleSignupSuccess}
            onSwitchToLogin={handleSwitchToLogin}
            onSocialLogin={handleSocialLogin}
          />
        )}

        {currentScreen === 'login' && (
          <LoginPage
            key="login"
            onLoginSuccess={handleLoginSuccess}
            onSwitchToSignup={handleSwitchToSignup}
            onForgotPassword={handleForgotPassword}
            onSocialLogin={handleSocialLogin}
          />
        )}

        {currentScreen === 'forgot-password' && (
          <ForgotPasswordPage
            key="forgot-password"
            onBack={handleBackToLogin}
          />
        )}

        {currentScreen === 'password-reset' && (
          <PasswordResetPage
            key="password-reset"
            onSuccess={handlePasswordResetSuccess}
          />
        )}

        {currentScreen === 'email-verification' && (
          <EmailVerificationPage
            key="email-verification"
            email={userEmail || 'user@example.com'}
            onContinue={handleEmailVerified}
            onChangeEmail={handleSwitchToSignup}
            onBackToLogin={handleBackToLogin}
          />
        )}

        {currentScreen === 'google-account-selection' && (
          <GoogleAccountSelection
            key="google-account-selection"
            onAccountSelect={handleGoogleAccountSelect}
            onBack={handleBackToSignup}
          />
        )}

        {currentScreen === 'linkedin-authorization' && (
          <LinkedInAuthorization
            key="linkedin-authorization"
            onAuthorize={handleLinkedInAuthorize}
            onBack={handleBackToSignup}
          />
        )}

        {currentScreen === 'profile-completion' && (
          <ProfileCompletion
            key="profile-completion"
            userInfo={socialUserInfo || undefined}
            provider={socialLoginProvider || undefined}
            onComplete={handleProfileComplete}
          />
        )}

        {(currentScreen === 'dashboard' || currentScreen === 'intake') && (
          <Dashboard
            key="dashboard"
            onStartNegotiation={handleStartNegotiation}
            onSettingsClick={handleSettingsClick}
            onResumeNegotiation={handleResumeNegotiation}
            onViewCompletedNegotiation={handleViewCompletedNegotiation}
            negotiations={negotiations}
            onDeleteNegotiation={handleDeleteNegotiation}
            userProfile={userProfile}
            userInitials={userInitials}
            userFirstName={userFirstName}
          />
        )}

        {currentScreen === 'circumstances' && (
          <SpecialCircumstancesV2
            key="circumstances"
            onComplete={handleCircumstancesComplete}
            onBack={handleSaveAndClose}
            onSaveProgress={handleSpecialCircumstancesDataSave}
          />
        )}

        {currentScreen === 'snapshot' && (
          <NegotiationCommandCenter
            key="snapshot"
            onViewStrategy={handleViewStrategy}
            onBack={handleNavigateToDashboard}
            onSettingsClick={handleSettingsClick}
          />
        )}

        {currentScreen === 'strategy' && (
          <ExecutionStrategy
            key="strategy"
            onBack={handleBackToSnapshot}
            onStartCoach={handleStartCoach}
          />
        )}

        {currentScreen === 'practice-simulator' && (
          <ObjectionSimulatorCoach
            key="practice-simulator"
            onBack={handleBackToSnapshot}
            negotiationId={currentNegotiationId || undefined}
          />
        )}

        {currentScreen === 'settings' && (
          <Settings
            key="settings"
            onBack={handleNavigateToDashboard}
            onLogout={handleLogout}
          />
        )}

        {currentScreen === 'logos' && (
          <LogoFinal
            key="logos"
          />
        )}
      </AnimatePresence>

      {/* Job Offer Form Modal Overlay */}
      {currentScreen === 'intake' && (
        <JobOfferForm
          key="intake"
          onComplete={handleJobOfferFormComplete}
          onBack={handleSaveAndClose}
          onSaveProgress={handleJobOfferDataSave}
          negotiationId={currentNegotiationId || undefined}
          initialData={jobOfferData}
          initialStep={jobOfferData?.currentStep || calculateNextStep(jobOfferData)}
          userId={user?.id}
        />
      )}
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}