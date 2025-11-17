
import React, { useState } from 'react';
import type { User } from '../types';
import { BackArrowIcon, LogoutIcon } from '../components/icons';

interface SettingsViewProps {
    currentUser: User;
    navigateTo: (view: 'chat' | 'settings') => void;
    onLogout: () => void;
}

const SettingsHeader: React.FC<{ title: string; onBack: () => void }> = ({ title, onBack }) => (
    <header className="p-4 bg-dark-surface flex items-center shadow-md">
        <button onClick={onBack} className="p-2 rounded-full hover:bg-dark-secondary mr-4">
            <BackArrowIcon />
        </button>
        <h1 className="text-xl font-bold">{title}</h1>
    </header>
);

const ProfileSection: React.FC<{ user: User }> = ({ user }) => (
    <div className="flex flex-col items-center p-6 bg-dark-primary rounded-lg m-4">
        <img src={user.avatar} alt={user.name} className="w-24 h-24 rounded-full border-4 border-brand-blue" />
        <h2 className="text-2xl font-semibold mt-4">{user.name}</h2>
        <p className="text-text-dark mt-1">{user.phone}</p>
        <p className="text-text-light text-center mt-2 italic">"{user.bio}"</p>
        <button className="mt-4 bg-dark-secondary hover:bg-dark-accent text-text-light font-bold py-2 px-4 rounded-full">
            Edit Profile
        </button>
    </div>
);

const SettingsItem: React.FC<{ icon: React.ReactNode; title: string; subtitle: string }> = ({ icon, title, subtitle }) => (
    <div className="flex items-center p-4 hover:bg-dark-primary rounded-lg cursor-pointer">
        <div className="p-2 bg-dark-secondary rounded-full mr-4 text-brand-blue">
            {icon}
        </div>
        <div>
            <h3 className="font-semibold text-text-light">{title}</h3>
            <p className="text-sm text-text-dark">{subtitle}</p>
        </div>
        <div className="flex-grow text-right">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 inline text-text-dark" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
        </div>
    </div>
);

const ToggleItem: React.FC<{ icon: React.ReactNode; title: string; subtitle: string, isEnabled: boolean, onToggle: ()=>void }> = ({ icon, title, subtitle, isEnabled, onToggle }) => (
    <div className="flex items-center p-4">
        <div className="p-2 bg-dark-secondary rounded-full mr-4 text-brand-blue">
            {icon}
        </div>
        <div>
            <h3 className="font-semibold text-text-light">{title}</h3>
            <p className="text-sm text-text-dark">{subtitle}</p>
        </div>
        <div className="flex-grow text-right">
             <label htmlFor={title} className="flex items-center cursor-pointer">
                <div className="relative">
                    <input id={title} type="checkbox" className="sr-only" checked={isEnabled} onChange={onToggle} />
                    <div className={`block w-14 h-8 rounded-full ${isEnabled ? 'bg-brand-blue' : 'bg-dark-accent'}`}></div>
                    <div className="dot absolute left-1 top-1 bg-white w-6 h-6 rounded-full transition-transform"></div>
                </div>
            </label>
            <style>{`.dot { transform: ${isEnabled ? 'translateX(100%)' : 'translateX(0)'}; }`}</style>
        </div>
    </div>
);


export const SettingsView: React.FC<SettingsViewProps> = ({ currentUser, navigateTo, onLogout }) => {
    const [notifications, setNotifications] = useState(true);
    const [readReceipts, setReadReceipts] = useState(true);

    return (
        <div className="h-screen w-screen flex flex-col bg-dark-bg">
            <SettingsHeader title="Settings" onBack={() => navigateTo('chat')} />
            <div className="flex-1 overflow-y-auto">
                <ProfileSection user={currentUser} />

                <div className="m-4 p-2 bg-dark-primary rounded-lg">
                     <SettingsItem
                        icon={<span className="text-2xl">👤</span>}
                        title="Account"
                        subtitle="Privacy, security, change number"
                    />
                     <SettingsItem
                        icon={<span className="text-2xl">💬</span>}
                        title="Chats"
                        subtitle="Theme, wallpapers, chat history"
                    />
                </div>
                 <div className="m-4 p-2 bg-dark-primary rounded-lg">
                    <ToggleItem
                        icon={<span className="text-2xl">🔔</span>}
                        title="Notifications"
                        subtitle="Message, group & call tones"
                        isEnabled={notifications}
                        onToggle={() => setNotifications(v => !v)}
                    />
                     <ToggleItem
                        icon={<span className="text-2xl">✔️</span>}
                        title="Read Receipts"
                        subtitle="If turned off, you won't send or receive read receipts."
                        isEnabled={readReceipts}
                        onToggle={() => setReadReceipts(v => !v)}
                    />
                 </div>

                 <div className="m-4 p-2 bg-dark-primary rounded-lg">
                    <SettingsItem
                        icon={<span className="text-2xl">💾</span>}
                        title="Data and storage usage"
                        subtitle="Network usage, auto-download"
                    />
                     <SettingsItem
                        icon={<span className="text-2xl">❓</span>}
                        title="Help"
                        subtitle="Help center, contact us, privacy policy"
                    />
                </div>
                
                <div className="m-4">
                     <button onClick={onLogout} className="w-full flex items-center justify-center p-4 bg-red-600/20 text-red-400 hover:bg-red-600/40 hover:text-red-300 rounded-lg font-semibold">
                        <LogoutIcon className="mr-2" />
                        Log Out
                    </button>
                </div>

            </div>
        </div>
    );
};
