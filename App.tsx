
import React, { useState, useEffect } from 'react';
import { PlayerProvider } from './contexts/PlayerContext';
import { AdProvider, useAdManager } from './contexts/AdContext';
import { ThemeProvider, useTheme } from './contexts/ThemeContext';
import Sidebar from './components/Sidebar';
import Player from './components/Player';
import MainContent from './components/MainContent';
import AdPlaceholder from './components/AdPlaceholder';
import { Menu } from 'lucide-react';

const AppContent: React.FC = () => {
    const { interstitialVisible, closeInterstitial } = useAdManager();
    const { theme } = useTheme();
    const [sidebarOpen, setSidebarOpen] = useState(false);

    useEffect(() => {
        document.documentElement.className = theme.className;
        const root = document.documentElement;
        root.style.setProperty('--color-primary', theme.colors.primary);
        root.style.setProperty('--color-secondary', theme.colors.secondary);
        root.style.setProperty('--color-surface', theme.colors.surface);
        root.style.setProperty('--color-text-primary', theme.colors.textPrimary);
        root.style.setProperty('--color-text-secondary', theme.colors.textSecondary);
        
        if (theme.backgroundImage) {
            document.body.style.backgroundImage = `url(${theme.backgroundImage})`;
            document.body.style.backgroundSize = 'cover';
            document.body.style.backgroundPosition = 'center';
        } else {
             document.body.style.backgroundImage = 'none';
        }

        if (theme.colors.background.startsWith('linear-gradient')) {
             document.body.style.background = theme.colors.background;
        } else {
            document.body.style.backgroundColor = theme.colors.background;
        }

    }, [theme]);

    return (
        <div className="h-screen w-screen flex flex-col antialiased overflow-hidden">
             <div className="relative flex-1 flex overflow-hidden">
                <Sidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />
                <div className="flex-1 flex flex-col overflow-hidden">
                    <MainContent onMenuClick={() => setSidebarOpen(true)} />
                </div>
            </div>
            <Player />
            {interstitialVisible && (
                <AdPlaceholder
                    type="interstitial"
                    onClose={closeInterstitial}
                />
            )}
        </div>
    );
};

const App: React.FC = () => {
    return (
        <ThemeProvider>
            <AdProvider>
                <PlayerProvider>
                    <AppContent />
                </PlayerProvider>
            </AdProvider>
        </ThemeProvider>
    );
};

export default App;