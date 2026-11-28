/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { AppProvider, useApp } from './context/AppContext';
import { ToastContainer } from './components/ui/Primitives';
import { LandingScreen } from './components/screens/LandingScreen';
import { AuthScreen } from './components/screens/AuthScreen';
import {
  GraduateFeedbackScreen,
  GraduateOpportunitiesScreen,
  GraduateProfileScreen,
  GraduateStatusScreen,
  GraduateSubmitScreen,
  GraduateVerifiedScreen,
} from './components/screens/GraduateScreens';
import {
  MentorDashboardScreen,
  MentorSetupScreen,
} from './components/screens/MentorScreens';
import {
  EmployerBrowseScreen,
  EmployerCandidateScreen,
  EmployerDashboardScreen,
  EmployerPostRoleScreen,
  EmployerSetupScreen,
} from './components/screens/EmployerScreens';

function ScreenRouter() {
  const { currentScreen, toasts, dismissToast } = useApp();

  const renderScreen = () => {
    switch (currentScreen) {
      case 'landing':
        return <LandingScreen />;
      case 'auth':
        return <AuthScreen />;
      case 'graduate-profile':
        return <GraduateProfileScreen />;
      case 'graduate-submit':
        return <GraduateSubmitScreen />;
      case 'graduate-status':
        return <GraduateStatusScreen />;
      case 'graduate-feedback':
        return <GraduateFeedbackScreen />;
      case 'graduate-verified':
        return <GraduateVerifiedScreen />;
      case 'graduate-opportunities':
        return <GraduateOpportunitiesScreen />;
      case 'mentor-setup':
        return <MentorSetupScreen />;
      case 'mentor-dashboard':
        return <MentorDashboardScreen />;
      case 'employer-setup':
        return <EmployerSetupScreen />;
      case 'employer-post-role':
        return <EmployerPostRoleScreen />;
      case 'employer-dashboard':
        return <EmployerDashboardScreen />;
      case 'employer-browse':
        return <EmployerBrowseScreen />;
      case 'employer-candidate':
        return <EmployerCandidateScreen />;
      default:
        return <LandingScreen />;
    }
  };

  return (
    <>
      <AnimatePresence mode="wait">
        <motion.div
          key={currentScreen}
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
        >
          {renderScreen()}
        </motion.div>
      </AnimatePresence>
      <ToastContainer toasts={toasts} onDismiss={dismissToast} />
    </>
  );
}

export default function App() {
  return (
    <AppProvider>
      <ScreenRouter />
    </AppProvider>
  );
}
