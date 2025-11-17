
import type { User, Chat, Message } from '../types';

export const mockUser: User = {
    id: 'user_0',
    name: 'You',
    avatar: 'https://picsum.photos/seed/you/200',
    phone: '+1 234 567 8900',
    bio: 'Just living the dream!',
    onlineStatus: 'online',
};

const users: User[] = [
    { id: 'user_1', name: 'Alice', avatar: 'https://picsum.photos/seed/alice/200', phone: '+1 111 222 3333', bio: 'Designer & Dreamer', onlineStatus: 'online' },
    { id: 'user_2', name: 'Bob', avatar: 'https://picsum.photos/seed/bob/200', phone: '+1 444 555 6666', bio: 'Coffee enthusiast', onlineStatus: 'offline' },
    { id: 'user_3', name: 'Charlie', avatar: 'https://picsum.photos/seed/charlie/200', phone: '+1 777 888 9999', bio: 'Traveling the world', onlineStatus: 'online' },
    { id: 'user_4', name: 'Diana', avatar: 'https://picsum.photos/seed/diana/200', phone: '+1 123 456 7890', bio: 'Reading a book', onlineStatus: 'offline' },
    { id: 'user_5', name: 'Team Project', avatar: 'https://picsum.photos/seed/team/200', phone: '', bio: 'Group for the main project', onlineStatus: 'offline'},
];

const generateMessages = (participants: string[]): Message[] => {
    const messages: Message[] = [];
    const now = Date.now();
    for (let i = 20; i > 0; i--) {
        const sender = participants[Math.floor(Math.random() * participants.length)];
        messages.push({
            id: `msg_${now}_${i}`,
            text: `This is mock message number ${21 - i}.`,
            timestamp: now - i * 60000 * Math.random() * 5,
            senderId: sender,
            status: sender === mockUser.id ? 'read' : 'sent',
        });
    }
     messages[18].text = "Hey, are we still on for the meeting tomorrow at 10 AM?";
     messages[19].text = "Yes, absolutely! I've prepared the presentation slides. I'll share them with you in a bit.";
    return messages;
};

export const mockChats: Chat[] = [
    {
        id: 'chat_1',
        participants: [mockUser, users[0]],
        messages: generateMessages([mockUser.id, users[0].id]),
    },
    {
        id: 'chat_2',
        participants: [mockUser, users[1]],
        messages: generateMessages([mockUser.id, users[1].id]),
    },
    {
        id: 'chat_3',
        participants: [mockUser, users[2]],
        messages: generateMessages([mockUser.id, users[2].id]),
    },
    {
        id: 'chat_4',
        participants: [mockUser, users[3]],
        messages: generateMessages([mockUser.id, users[3].id]),
    },
    {
        id: 'chat_5',
        participants: [mockUser, users[0], users[1], users[4]],
        messages: generateMessages([mockUser.id, users[0].id, users[1].id, users[4].id]),
    },
];
