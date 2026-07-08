import { Search, Plus, MoreHorizontal, X, Smile, Image as ImageIcon, Paperclip, Send, ArrowLeft } from "lucide-react";
import { useState } from "react";

type Priority = "High" | "Medium" | "Low";

interface ChatPreview {
  id: string;
  user: string;
  initials: string;
  avatarBg: string;
  time: string;
  message: string;
  priority: Priority;
  status: "Open" | "Pending" | "Resolved";
  unreadCount?: number;
}

interface Message {
  id: string;
  text: string;
  time: string;
  isSender: boolean;
  isRead?: boolean;
}

const CONVERSATIONS: ChatPreview[] = [
  {
    id: "1",
    user: "Sarah Johnson",
    initials: "SJ",
    avatarBg: "bg-[#163f5f]",
    time: "2m",
    message: "I still can't access the co...",
    priority: "High",
    status: "Open",
    unreadCount: 3,
  },
  {
    id: "2",
    user: "James Wilson",
    initials: "JW",
    avatarBg: "bg-[#3b82f6]",
    time: "15m",
    message: "Thanks for the help! Much ap...",
    priority: "Low",
    status: "Resolved",
  },
  {
    id: "3",
    user: "Emma Rodriguez",
    initials: "ER",
    avatarBg: "bg-[#a855f7]",
    time: "1h",
    message: "When will my refund be ...",
    priority: "High",
    status: "Pending",
    unreadCount: 1,
  },
  {
    id: "4",
    user: "Liam Thompson",
    initials: "LT",
    avatarBg: "bg-[#22c55e]",
    time: "2h",
    message: "The video quality has improv...",
    priority: "Low",
    status: "Open",
  },
  {
    id: "5",
    user: "Olivia Martinez",
    initials: "OM",
    avatarBg: "bg-[#f97316]",
    time: "3h",
    message: "How do I download the c...",
    priority: "Medium",
    status: "Pending",
    unreadCount: 2,
  },
  {
    id: "6",
    user: "Noah Davis",
    initials: "ND",
    avatarBg: "bg-[#06b6d4]",
    time: "5h",
    message: "My account is still locked.",
    priority: "High",
    status: "Resolved",
  }
];

const MESSAGES: Message[] = [
  {
    id: "1",
    text: "Hi, I'm having trouble accessing the course materials for Web Development.",
    time: "09:10",
    isSender: false,
  },
  {
    id: "2",
    text: "Hello Sarah! Let me look into that for you right away.",
    time: "09:12",
    isSender: true,
    isRead: true,
  },
  {
    id: "3",
    text: "I've tried logging out and back in but it doesn't help.",
    time: "09:13",
    isSender: false,
  },
  {
    id: "4",
    text: "I can see your enrollment is active. Let me refresh your access permissions.",
    time: "09:15",
    isSender: true,
    isRead: true,
  },
  {
    id: "5",
    text: "I still can't access the course materials.",
    time: "09:16",
    isSender: false,
  }
];

const TABS = ["All", "Open", "Pending", "Resolved"];

export default function SupportChat() {
  const [activeTab, setActiveTab] = useState("All");
  const [activeChatId, setActiveChatId] = useState<string | null>(null);

  const filteredConversations = activeTab === "All"
    ? CONVERSATIONS
    : CONVERSATIONS.filter(c => c.status === activeTab);

  const activeChat = CONVERSATIONS.find(c => c.id === activeChatId);

  return (
    <div className="flex flex-row w-full overflow-hidden gap-4 lg:gap-6 flex-1 min-h-0">

      {/* Left Sidebar: Conversations */}
      <div className={`w-full lg:w-[320px] xl:w-[380px] bg-white rounded-2xl shadow-sm border border-gray-100 flex-col overflow-hidden shrink-0 ${activeChatId ? "hidden lg:flex" : "flex"}`}>

        {/* Header */}
        <div className="p-4 md:p-5 border-b border-gray-100 flex flex-col gap-4 md:gap-5">
          <div className="flex items-center justify-between">
            <h2 className="text-[16px] md:text-[17px] font-bold text-[#163f5f]">Conversations</h2>
            <button className="w-8 h-8 rounded-full bg-[#163f5f] text-white flex items-center justify-center hover:bg-[#163f5f]/90 transition-colors shadow-sm cursor-pointer">
              <Plus className="w-4 h-4 md:w-5 md:h-5" />
            </button>
          </div>

          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search..."
              className="w-full bg-[#f8fafc] border border-gray-200 rounded-xl pl-10 pr-4 py-2 md:py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#163f5f]/20 focus:border-[#163f5f] transition-all"
            />
          </div>

          {/* Tabs */}
          <div className="flex items-center justify-between border-b border-gray-100 px-1 mt-1 overflow-x-auto scrollbar-hide gap-4">
            {TABS.map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`pb-2 md:pb-3 text-[12px] md:text-[13px] font-bold transition-colors relative cursor-pointer whitespace-nowrap ${activeTab === tab ? "text-[#163f5f]" : "text-gray-400 hover:text-gray-600"}`}
              >
                {tab}
                {activeTab === tab && (
                  <div className="absolute bottom-0 left-0 w-full h-[3px] bg-[#163f5f] rounded-t-full" />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* List */}
        <div className="flex-1 overflow-y-auto scrollbar-hide min-h-0">
          {filteredConversations.map((chat) => (
            <div
              key={chat.id}
              onClick={() => setActiveChatId(chat.id)}
              className={`flex items-start gap-3 p-4 md:p-5 border-b border-gray-50 cursor-pointer transition-colors ${chat.id === activeChatId ? "bg-[#f8fafc] border-l-4 border-l-[#163f5f]" : "hover:bg-gray-50 border-l-4 border-l-transparent"}`}
            >
              <div className={`w-10 h-10 md:w-11 md:h-11 rounded-full flex items-center justify-center text-white font-bold text-[12px] md:text-[13px] shrink-0 ${chat.avatarBg} shadow-sm`}>
                {chat.initials}
              </div>

              <div className="flex-1 min-w-0 flex flex-col gap-1 md:gap-1.5 mt-0.5">
                <div className="flex items-center justify-between">
                  <h3 className={`text-[13px] md:text-[14px] font-bold truncate ${chat.id === activeChatId ? "text-[#163f5f]" : "text-gray-800"}`}>{chat.user}</h3>
                  <span className={`text-[10px] md:text-[11px] ${chat.id === activeChatId ? "text-[#163f5f] font-bold" : "text-gray-400 font-medium"}`}>{chat.time}</span>
                </div>

                <p className={`text-[12px] md:text-[13px] truncate pr-4 ${chat.id === activeChatId ? "text-gray-600 font-medium" : "text-gray-400"}`}>{chat.message}</p>

                <div className="flex items-center justify-between mt-1">
                  <span className={`text-[10px] md:text-[11px] font-bold ${chat.priority === 'High' ? 'text-red-500' : chat.priority === 'Medium' ? 'text-orange-500' : 'text-blue-400'}`}>
                    {chat.priority}
                  </span>

                  {chat.unreadCount && (
                    <div className="w-4 h-4 md:w-5 md:h-5 rounded-full bg-[#163f5f] text-white flex items-center justify-center text-[9px] md:text-[10px] font-bold shadow-sm">
                      {chat.unreadCount}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Middle: Chat Window */}
      <div className={`flex-1 bg-white rounded-2xl shadow-sm border border-gray-100 flex-col overflow-hidden ${!activeChatId ? "hidden lg:flex" : "flex"}`}>

        {/* Chat Header */}
        <div className="p-3 md:p-4 px-4 md:px-6 border-b border-gray-100 flex items-center justify-between bg-white shrink-0">
          {activeChat ? (
            <>
              <div className="flex items-center gap-2 md:gap-4">
                <button
                  onClick={() => setActiveChatId(null)}
                  className="lg:hidden w-8 h-8 flex items-center justify-center text-gray-500 hover:bg-gray-50 rounded-full cursor-pointer"
                >
                  <ArrowLeft className="w-5 h-5" />
                </button>
                <div className={`w-9 h-9 md:w-11 md:h-11 rounded-full flex items-center justify-center text-white font-bold text-[12px] md:text-sm shadow-sm ${activeChat.avatarBg}`}>
                  {activeChat.initials}
                </div>
                <div className="flex flex-col">
                  <h2 className="text-[14px] md:text-[16px] font-bold text-[#163f5f]">{activeChat.user}</h2>
                  <div className="flex items-center gap-1.5 mt-0.5">
                    <div className="w-1.5 h-1.5 md:w-2 md:h-2 rounded-full bg-green-500"></div>
                    <span className="text-[11px] md:text-[12px] text-green-500 font-bold">Online</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-1 md:gap-3">
              
                <button className="w-8 h-8 md:w-9 md:h-9 flex items-center justify-center text-gray-400 hover:text-gray-600 transition-colors rounded-full hover:bg-gray-50 border border-transparent cursor-pointer">
                  <MoreHorizontal className="w-4 h-4 md:w-5 md:h-5" />
                </button>
                <button
                  onClick={() => setActiveChatId(null)}
                  className="w-8 h-8 md:w-9 md:h-9 flex items-center justify-center text-gray-400 hover:text-gray-600 transition-colors rounded-full hover:bg-gray-50 border border-transparent cursor-pointer"
                >
                  <X className="w-4 h-4 md:w-5 md:h-5" />
                </button>
              </div>
            </>
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center text-center p-8">
              <div className="w-16 h-16 rounded-full bg-gray-50 flex items-center justify-center mb-4">
                <Search className="w-8 h-8 text-gray-300" />
              </div>
              <h3 className="text-lg font-bold text-[#163f5f] mb-1">No conversation selected</h3>
              <p className="text-sm text-gray-400">Choose a conversation from the list to start chatting.</p>
            </div>
          )}
        </div>

        {/* Chat Messages */}
        <div className="flex-1 overflow-y-auto scrollbar-hide p-4 md:p-5 bg-[#f8fafc] flex flex-col gap-4 md:gap-6 min-h-0">
          {activeChat && (
            <>
              <div className="flex justify-center my-1 md:my-2">
                <span className="px-3 md:px-4 py-1 md:py-1.5 bg-white border border-gray-100 rounded-full text-[11px] md:text-[12px] font-bold text-gray-400 shadow-sm">
                  Today
                </span>
              </div>

              {MESSAGES.map((msg) => (
                <div key={msg.id} className={`flex flex-col max-w-[85%] md:max-w-[70%] ${msg.isSender ? "self-end items-end" : "self-start items-start"}`}>
                  <div className={`p-3 md:p-4 md:px-5 rounded-2xl md:rounded-[20px] shadow-sm ${msg.isSender ? "bg-[#163f5f] text-white rounded-tr-sm" : "bg-white border border-gray-100 text-gray-700 rounded-tl-sm"}`}>
                    <p className="text-[13px] md:text-[14px] leading-relaxed">{msg.text}</p>
                  </div>
                  <div className="flex items-center gap-1.5 mt-1 md:mt-2 px-1">
                    <span className="text-[10px] md:text-[11px] text-gray-400 font-medium">{msg.time}</span>
                    {msg.isSender && msg.isRead && (
                      <span className="text-blue-500 text-[10px] md:text-[12px] font-bold leading-none tracking-tighter">✓✓</span>
                    )}
                  </div>
                </div>
              ))}
            </>
          )}
        </div>

        {/* Chat Input */}
        {activeChat && (
          <div className="p-3 md:p-5 bg-white border-t border-gray-100 shrink-0">
            <div className="flex items-center gap-1 md:gap-2 bg-[#f8fafc] p-2 md:p-2.5 rounded-xl md:rounded-2xl border border-gray-200 focus-within:border-[#163f5f] focus-within:ring-1 focus-within:ring-[#163f5f] transition-all">
              <button className="p-1.5 md:p-2 text-gray-400 hover:text-orange-400 transition-colors rounded-xl hover:bg-white shadow-sm cursor-pointer shrink-0">
                <Smile className="w-4 h-4 md:w-5 md:h-5" />
              </button>
              <button className="p-1.5 md:p-2 text-gray-400 hover:text-[#163f5f] transition-colors rounded-xl hover:bg-white shadow-sm cursor-pointer">
                <ImageIcon className="w-4 h-4 md:w-5 md:h-5" />
              </button>
              <button className="p-1.5 md:p-2 text-gray-400 hover:text-[#163f5f] transition-colors rounded-xl hover:bg-white shadow-sm cursor-pointer">
                <Paperclip className="w-4 h-4 md:w-5 md:h-5" />
              </button>

              <input
                type="text"
                placeholder="Type a message..."
                className="flex-1 min-w-0 bg-transparent border-none focus:outline-none text-[13px] md:text-[14px] px-2 md:px-3 text-gray-700 font-medium placeholder:font-normal"
              />

              <button className="w-9 h-9 md:w-11 md:h-11 shrink-0 rounded-xl bg-[#163f5f] text-white flex items-center justify-center hover:bg-[#163f5f]/90 transition-colors shadow-md ml-1 md:ml-2 cursor-pointer">
                <Send className="w-4 h-4 md:w-5 md:h-5 ml-0.5 md:ml-1" />
              </button>
            </div>
          </div>
        )}

      </div>

    </div>
  );
}
