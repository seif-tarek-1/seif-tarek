
import React, { useState, useEffect, useRef } from 'react';
import type { Chat, User, Message } from '../types';
import { mockChats, mockUser } from '../data/mock';
import { SearchIcon, MenuIcon, BackArrowIcon, SendIcon, PaperclipIcon, CameraIcon, CheckIcon, DoubleCheckIcon, SettingsIcon, ProfileIcon } from '../components/icons';

// --- PROPS INTERFaces ---
interface ChatViewProps {
    currentUser: User;
    navigateTo: (view: 'chat' | 'settings') => void;
}

interface ChatListProps {
    chats: Chat[];
    onSelectChat: (chatId: string) => void;
    selectedChatId: string | null;
    currentUser: User;
    navigateTo: (view: 'chat' | 'settings') => void;
}

interface ConversationProps {
    chat: Chat | undefined;
    currentUser: User;
    onSendMessage: (chatId: string, message: Message) => void;
    onBack: () => void;
}


// --- HELPER COMPONENTS ---

const Avatar: React.FC<{ user: User }> = ({ user }) => (
    <div className="relative">
        <img className="w-10 h-10 rounded-full" src={user.avatar} alt={user.name} />
        {user.onlineStatus === 'online' && (
            <span className="bottom-0 left-7 absolute w-3.5 h-3.5 bg-brand-green border-2 border-white dark:border-dark-primary rounded-full"></span>
        )}
    </div>
);

const ChatItem: React.FC<{ chat: Chat; isSelected: boolean; onClick: () => void; currentUser: User }> = ({ chat, isSelected, onClick, currentUser }) => {
    const otherParticipant = chat.participants.find(p => p.id !== currentUser.id) ?? chat.participants[0];
    const lastMessage = chat.messages[chat.messages.length - 1];

    return (
        <li onClick={onClick} className={`flex items-center p-3 cursor-pointer rounded-lg transition-colors duration-200 ${isSelected ? 'bg-brand-blue/30' : 'hover:bg-dark-secondary'}`}>
            <Avatar user={otherParticipant} />
            <div className="ml-3 flex-1">
                <p className="font-semibold text-text-light">{otherParticipant.name}</p>
                <p className="text-sm text-text-dark truncate">{lastMessage?.text}</p>
            </div>
            <div className="text-xs text-text-dark text-right">
                <p>{new Date(lastMessage?.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
                {/* Unread count badge */}
            </div>
        </li>
    );
};

const MessageBubble: React.FC<{ message: Message; isOwn: boolean }> = ({ message, isOwn }) => {
    const alignment = isOwn ? 'justify-end' : 'justify-start';
    const bgColor = isOwn ? 'bg-brand-blue' : 'bg-dark-secondary';
    const textColor = 'text-text-light';
    const borderRadius = isOwn ? 'rounded-br-none' : 'rounded-bl-none';

    return (
        <div className={`flex ${alignment} mb-2`}>
            <div className={`max-w-xs md:max-w-md lg:max-w-lg px-4 py-2 rounded-2xl ${bgColor} ${textColor} ${borderRadius}`}>
                <p>{message.text}</p>
                <div className="flex items-center justify-end text-xs text-gray-300 mt-1">
                    <span>{new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                    {isOwn && (
                        <span className="ml-1">
                            {message.status === 'read' ? <DoubleCheckIcon className="text-blue-300" /> : <CheckIcon />}
                        </span>
                    )}
                </div>
            </div>
        </div>
    );
};

const WelcomeView: React.FC = () => (
    <div className="h-full w-full flex-col items-center justify-center bg-dark-primary hidden md:flex">
         <div className="text-center">
            <h2 className="text-2xl font-semibold text-text-light">Welcome to FlowChat</h2>
            <p className="text-text-dark mt-2">Select a chat to start messaging</p>
        </div>
    </div>
);


// --- VIEW COMPONENTS ---

const ChatList: React.FC<ChatListProps> = ({ chats, onSelectChat, selectedChatId, currentUser, navigateTo }) => (
    <div className="h-full w-full bg-dark-primary flex flex-col">
        <header className="p-4 bg-dark-surface flex items-center justify-between shadow-md z-10">
             <div className="flex items-center">
                <img src={currentUser.avatar} alt="You" className="w-10 h-10 rounded-full" />
                <h1 className="text-xl font-bold ml-3">FlowChat</h1>
            </div>
            <div className="flex items-center space-x-2">
                 <button onClick={() => navigateTo('settings')} className="p-2 rounded-full hover:bg-dark-secondary text-text-dark hover:text-text-light">
                    <SettingsIcon />
                </button>
            </div>
        </header>
        <div className="p-4">
            <div className="relative">
                <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-text-dark" />
                <input type="text" placeholder="Search chats..." className="w-full bg-dark-secondary border border-dark-accent rounded-full py-2 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-brand-blue" />
            </div>
        </div>
        <ul className="flex-1 overflow-y-auto px-2">
            {chats.map(chat => (
                <ChatItem key={chat.id} chat={chat} isSelected={chat.id === selectedChatId} onClick={() => onSelectChat(chat.id)} currentUser={currentUser} />
            ))}
        </ul>
    </div>
);

const Conversation: React.FC<ConversationProps> = ({ chat, currentUser, onSendMessage, onBack }) => {
    const [newMessage, setNewMessage] = useState('');
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const otherParticipant = chat?.participants.find(p => p.id !== currentUser.id) ?? chat?.participants[0];

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [chat?.messages]);

    if (!chat || !otherParticipant) {
        return <WelcomeView />;
    }
    
    const handleSend = () => {
        if (newMessage.trim()) {
            const message: Message = {
                id: `msg_${Date.now()}`,
                text: newMessage,
                timestamp: Date.now(),
                senderId: currentUser.id,
                status: 'sent',
            };
            onSendMessage(chat.id, message);
            setNewMessage('');
        }
    };
    
    return (
        <div className="h-full bg-dark-bg flex flex-col">
            <header className="p-3 bg-dark-surface flex items-center shadow-md z-10">
                <button onClick={onBack} className="p-2 rounded-full hover:bg-dark-secondary mr-2 md:hidden">
                    <BackArrowIcon />
                </button>
                <img className="w-10 h-10 rounded-full" src={otherParticipant.avatar} alt={otherParticipant.name} />
                <div className="ml-3">
                    <h2 className="font-semibold">{otherParticipant.name}</h2>
                    <p className="text-sm text-text-dark">{otherParticipant.onlineStatus}</p>
                </div>
                <div className="flex-grow"></div>
                <button className="p-2 rounded-full hover:bg-dark-secondary"><SearchIcon /></button>
                <button className="p-2 rounded-full hover:bg-dark-secondary"><MenuIcon /></button>
            </header>
            <div className="flex-1 overflow-y-auto p-4 bg-center bg-cover" style={{backgroundImage: "url('https://picsum.photos/seed/wallpaper/1920/1080')"}}>
                 <div className="backdrop-blur-sm bg-black/30 p-4 rounded-lg h-full overflow-y-auto">
                    {chat.messages.map(msg => (
                        <MessageBubble key={msg.id} message={msg} isOwn={msg.senderId === currentUser.id} />
                    ))}
                    <div ref={messagesEndRef} />
                </div>
            </div>
            <footer className="p-4 bg-dark-surface">
                <div className="flex items-center bg-dark-secondary rounded-full p-2">
                    <button className="p-2 text-text-dark hover:text-text-light"><PaperclipIcon /></button>
                    <input
                        type="text"
                        placeholder="Type a message..."
                        className="flex-1 bg-transparent px-4 focus:outline-none"
                        value={newMessage}
                        onChange={(e) => setNewMessage(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                    />
                    <button className="p-2 text-text-dark hover:text-text-light"><CameraIcon /></button>
                    <button onClick={handleSend} className="p-2 bg-brand-blue text-white rounded-full ml-2">
                        <SendIcon className="w-5 h-5 transform -rotate-45"/>
                    </button>
                </div>
            </footer>
        </div>
    );
};


// --- MAIN VIEW COMPONENT ---

export const ChatView: React.FC<ChatViewProps> = ({ currentUser, navigateTo }) => {
    const [chats, setChats] = useState<Chat[]>(mockChats);
    const [selectedChatId, setSelectedChatId] = useState<string | null>(null);

    const handleSelectChat = (chatId: string) => {
        setSelectedChatId(chatId);
    };

    const handleSendMessage = (chatId: string, message: Message) => {
        setChats(prevChats => {
            const newChats = [...prevChats];
            const chatIndex = newChats.findIndex(c => c.id === chatId);
            if (chatIndex !== -1) {
                newChats[chatIndex].messages.push(message);
            }
            return newChats;
        });
        
        // Simulate a reply
        setTimeout(() => {
            const otherParticipant = chats.find(c => c.id === chatId)?.participants.find(p => p.id !== currentUser.id);
            if(otherParticipant) {
                const reply: Message = {
                    id: `msg_${Date.now()}_reply`,
                    text: "Sounds good!",
                    timestamp: Date.now(),
                    senderId: otherParticipant.id,
                    status: 'sent'
                };
                 setChats(prevChats => {
                    const newChats = [...prevChats];
                    const chatIndex = newChats.findIndex(c => c.id === chatId);
                    if (chatIndex !== -1) {
                        newChats[chatIndex].messages.push(reply);
                    }
                    return newChats;
                });
            }
        }, 1500);
    };

    const selectedChat = chats.find(chat => chat.id === selectedChatId);

    return (
        <div className="h-full w-full flex">
            <div className={`
                w-full md:w-1/3 md:max-w-sm lg:max-w-md border-r border-dark-accent 
                ${selectedChatId ? 'hidden md:flex' : 'flex'} flex-col
            `}>
                <ChatList chats={chats} onSelectChat={handleSelectChat} selectedChatId={selectedChatId} currentUser={currentUser} navigateTo={navigateTo}/>
            </div>

            <div className={`
                w-full md:flex-1
                ${selectedChatId ? 'flex' : 'hidden md:flex'} flex-col
            `}>
                <Conversation chat={selectedChat} currentUser={currentUser} onSendMessage={handleSendMessage} onBack={() => setSelectedChatId(null)} />
            </div>
        </div>
    );
};
