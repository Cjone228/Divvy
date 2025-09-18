import React, { useState } from 'react';
import { Dashboard } from './components/Dashboard';
import { ReceiptScan } from './components/ReceiptScan';
import { ItemReview } from './components/ItemReview';
import { PeopleSetup } from './components/PeopleSetup';
import { ItemAssignment } from './components/ItemAssignment';
import { Results } from './components/Results';

export interface Person {
  id: string;
  name: string;
  color: string;
  avatar?: string;
}

export interface Item {
  id: string;
  name: string;
  price: number;
  assignedTo?: string[];
}

export interface AppState {
  people: Person[];
  items: Item[];
  tax: number;
  tip: number;
}

type Screen = 'dashboard' | 'scan' | 'review' | 'people' | 'assign' | 'results';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('dashboard');
  const [appState, setAppState] = useState<AppState>({
    people: [],
    items: [],
    tax: 0,
    tip: 0,
  });

  const updateAppState = (updates: Partial<AppState>) => {
    setAppState(prev => ({ ...prev, ...updates }));
  };

  const navigateToScreen = (screen: Screen) => {
    setCurrentScreen(screen);
  };

  const resetApp = () => {
    setAppState({
      people: [],
      items: [],
      tax: 0,
      tip: 0,
    });
    setCurrentScreen('dashboard');
  };

  switch (currentScreen) {
    case 'dashboard':
      return <Dashboard onNavigate={navigateToScreen} />;
    
    case 'scan':
      return (
        <ReceiptScan 
          onBack={() => navigateToScreen('dashboard')}
          onNext={(items) => {
            updateAppState({ items });
            navigateToScreen('review');
          }}
        />
      );
    
    case 'review':
      return (
        <ItemReview 
          items={appState.items}
          onBack={() => navigateToScreen('scan')}
          onNext={(items, tax, tip) => {
            updateAppState({ items, tax, tip });
            navigateToScreen('people');
          }}
        />
      );
    
    case 'people':
      return (
        <PeopleSetup 
          people={appState.people}
          onBack={() => navigateToScreen('review')}
          onNext={(people) => {
            updateAppState({ people });
            navigateToScreen('assign');
          }}
        />
      );
    
    case 'assign':
      return (
        <ItemAssignment 
          people={appState.people}
          items={appState.items}
          onBack={() => navigateToScreen('people')}
          onNext={(items) => {
            updateAppState({ items });
            navigateToScreen('results');
          }}
        />
      );
    
    case 'results':
      return (
        <Results 
          people={appState.people}
          items={appState.items}
          tax={appState.tax}
          tip={appState.tip}
          onBack={() => navigateToScreen('assign')}
          onStartOver={resetApp}
        />
      );
    
    default:
      return <Dashboard onNavigate={navigateToScreen} />;
  }
}