
export interface User {
  id: string;
  name: string;
  avatar: string;
  phone: string;
  bio: string;
  onlineStatus: 'online' | 'offline' | 'typing...';
}

export interface Message {
  id: string;
  text: string;
  timestamp: number;
  senderId: string;
  status: 'sent' | 'delivered' | 'read';
}

export interface Chat {
  id: string;
  participants: User[];
  messages: Message[];
}
