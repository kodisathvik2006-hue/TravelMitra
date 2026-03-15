import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { io, Socket } from 'socket.io-client';
import { Send } from 'lucide-react';

let socket: Socket;

const Chat = () => {
    const { tripId } = useParams();
    const [message, setMessage] = useState('');
    const [messages, setMessages] = useState<{ user: string, text: string, time: string }[]>([]);

    useEffect(() => {
        // In real app, connect to actual server URL
        socket = io('http://localhost:5000');

        socket.emit('join_trip', tripId);

        socket.on('receive_message', (data) => {
            setMessages((prev) => [...prev, data]);
        });

        return () => {
            socket.disconnect();
        };
    }, [tripId]);

    const sendMessage = (e: React.FormEvent) => {
        e.preventDefault();
        if (message.trim()) {
            const msgData = {
                room: tripId,
                user: 'Me', // Should be dynamic
                text: message,
                time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
            };

            socket.emit('send_message', msgData);
            setMessages((prev) => [...prev, msgData]);
            setMessage('');
        }
    };

    return (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 h-[calc(100vh-80px)]">
            <div className="bg-white rounded-3xl shadow-sm border border-slate-100 flex flex-col h-full overflow-hidden">

                {/* Chat Header */}
                <div className="px-6 py-4 border-b border-slate-100 bg-slate-50 flex items-center justify-between">
                    <div>
                        <h2 className="text-xl font-bold text-slate-900">Trip Discussion</h2>
                        <p className="text-sm text-slate-500">Trip ID: {tripId}</p>
                    </div>
                    <div className="flex -space-x-2">
                        <div className="w-8 h-8 rounded-full bg-blue-100 border-2 border-white flex items-center justify-center text-xs font-bold text-blue-600">K</div>
                        <div className="w-8 h-8 rounded-full bg-green-100 border-2 border-white flex items-center justify-center text-xs font-bold text-green-600">R</div>
                        <div className="w-8 h-8 rounded-full bg-slate-100 border-2 border-white flex items-center justify-center text-xs font-bold text-slate-600">+2</div>
                    </div>
                </div>

                {/* Messages Area */}
                <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-slate-50/50">
                    {messages.length === 0 ? (
                        <div className="h-full flex flex-col items-center justify-center text-slate-400 space-y-2 text-center">
                            <p>No messages yet. Say hello to your trip companions!</p>
                        </div>
                    ) : (
                        messages.map((msg, i) => (
                            <div key={i} className={`flex flex-col ${msg.user === 'Me' ? 'items-end' : 'items-start'}`}>
                                <div className="flex items-end gap-2 max-w-[80%]">
                                    {msg.user !== 'Me' && (
                                        <div className="w-8 h-8 rounded-full bg-slate-200 flex-shrink-0 flex items-center justify-center text-xs font-bold text-slate-600">
                                            {msg.user.charAt(0)}
                                        </div>
                                    )}
                                    <div className={`px-4 py-3 rounded-2xl ${msg.user === 'Me' ? 'bg-blue-600 text-white rounded-br-sm' : 'bg-white border border-slate-100 shadow-sm text-slate-800 rounded-bl-sm'}`}>
                                        {msg.user !== 'Me' && <p className="text-xs font-bold mb-1 opacity-70">{msg.user}</p>}
                                        <p>{msg.text}</p>
                                    </div>
                                </div>
                                <span className="text-xs text-slate-400 mt-1 px-10">{msg.time}</span>
                            </div>
                        ))
                    )}
                </div>

                {/* Input Area */}
                <div className="p-4 border-t border-slate-100 bg-white">
                    <form onSubmit={sendMessage} className="relative flex items-center">
                        <input
                            type="text"
                            value={message}
                            onChange={(e) => setMessage(e.target.value)}
                            placeholder="Type your message..."
                            className="w-full pl-6 pr-14 py-4 bg-slate-50 border border-slate-200 rounded-full focus:ring-2 focus:ring-blue-500 outline-none transition"
                        />
                        <button
                            type="submit"
                            className="absolute right-2 p-2 bg-blue-600 hover:bg-blue-700 text-white rounded-full transition-colors"
                            disabled={!message.trim()}
                        >
                            <Send size={20} />
                        </button>
                    </form>
                </div>

            </div>
        </div>
    );
};

export default Chat;
