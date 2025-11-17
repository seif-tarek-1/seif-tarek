
import React, { useState, useCallback } from 'react';
import { AuthView } from './views/AuthView';
import { ChatView } from './views/ChatView';
import { SettingsView } from './views/SettingsView';
import type { User } from './types';
import { mockUser } from './data/mock';

type View = 'auth' | 'chat' | 'settings';

const App: React.FC = () => {
    const [currentUser, setCurrentUser] = useState<User | null>(null);
    const [currentView, setCurrentView] = useState<View>('auth');

    const handleLogin = useCallback(() => {
        setCurrentUser(mockUser);
        setCurrentView('chat');
    }, []);

    const handleLogout = useCallback(() => {
        setCurrentUser(null);
        setCurrentView('auth');
    }, []);

    const navigateTo = useCallback((view: View) => {
        setCurrentView(view);
    }, []);

    const renderContent = () => {
        if (!currentUser) {
            return <AuthView onLogin={handleLogin} />;
        }

        switch (currentView) {
            case 'chat':
                return <ChatView currentUser={currentUser} navigateTo={navigateTo} />;
            case 'settings':
                return <SettingsView currentUser={currentUser} navigateTo={navigateTo} onLogout={handleLogout} />;
            default:
                return <AuthView onLogin={handleLogin} />;
        }
    };

    return (
        <div className="h-screen w-screen bg-dark-bg font-sans overflow-hidden">
            {renderContent()}
        </div>
    );
};

export default App;
