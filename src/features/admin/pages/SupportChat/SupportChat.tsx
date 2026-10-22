import { Search, MoreHorizontal, X, Paperclip, Send, ArrowLeft, SlidersHorizontal, ChevronLeft, ChevronRight, RotateCcw } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { useGetAllTickets, useSendMessage } from "../../hooks/useTickets";
import type { Priority, Ticket, TicketStatus } from "../../../../types/tickets";
import TicketDetailsModal from "../../../../components/models/ticketDetailsModal";
import ChatMessages from "./ChatMessages";

const TABS: { label: string; value: "All" | TicketStatus }[] = [
  { label: "All", value: "All" },
  { label: "Open", value: "OPEN" },
  { label: "Pending", value: "IN_PROGRESS" },
  { label: "Resolved", value: "RESOLVED" },
];

const getInitials = (name?: string | null): string => {
  if (!name || typeof name !== "string") return "?";
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "?";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
};

const getTicketUser = (ticket?: Ticket | null) => {
  if (!ticket) return { name: "User", photo: null, email: "" };
  const user =
    typeof ticket.userId === "object" && ticket.userId !== null
      ? ticket.userId
      : ticket.user && typeof ticket.user === "object"
        ? ticket.user
        : null;

  const name =
    user?.fullName ||
    user?.email ||
    (typeof ticket.userId === "string" ? `User #${ticket.ticketNumber || ticket.id?.slice(0, 5)}` : "User");
  const photo = user?.profilePhoto || null;
  const email = user?.email || "";
  return { name, photo, email };
};

export default function SupportChat() {
  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [activeTab, setActiveTab] = useState<"All" | TicketStatus>("All");
  const [priorityFilter, setPriorityFilter] = useState<"all" | Priority>("all");
  const [sortBy, setSortBy] = useState<"desc" | "asc">("desc");
  const [page, setPage] = useState<number>(1);
  const [limit, setLimit] = useState<number>(10);
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const [activeChatId, setActiveChatId] = useState<string | null>(null);

  const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false)

  // Debounce search input
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchTerm);
      setPage(1);
    }, 400);
    return () => clearTimeout(timer);
  }, [searchTerm]);

  const { data, isLoading } = useGetAllTickets({
    page,
    limit,
    search: debouncedSearch || undefined,
    status: activeTab === "All" ? undefined : activeTab,
    priority: priorityFilter === "all" ? undefined : priorityFilter,
    sort: sortBy,
  });

  const tickets = data?.data?.data ?? [];
  const pagination = data?.data?.pagination;

  const hasActiveFilters = priorityFilter !== "all" || sortBy !== "desc" || limit !== 10;

  const resetFilters = () => {
    setPriorityFilter("all");
    setSortBy("desc");
    setLimit(10);
    setSearchTerm("");
    setDebouncedSearch("");
    setActiveTab("All");
    setPage(1);
  };

  const handleTabChange = (tab: "All" | TicketStatus) => {
    setActiveTab(tab);
    setPage(1);
  };

  const activeChat = tickets.find((t) => t.id === activeChatId);


  const [messageText, setMessageText] = useState("");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { mutate: sendMessages, isPending: isSendingMessages } = useSendMessage();

  const handleSendMessage = () => {
    if (!activeChatId || (!messageText.trim() && !selectedFile)) return;

    sendMessages({
        ticketId: activeChatId,
        payload: {
          message: messageText.trim(),
          ...(selectedFile ? { attachment: selectedFile } : {}),
        },
      },
      {
        onSuccess: () => {
          setMessageText("");
          setSelectedFile(null);
          if (fileInputRef.current) {
            fileInputRef.current.value = "";
          }
        },
      }
    );
  };

  return (
    <div className="flex flex-row w-full  gap-4 lg:gap-6 flex-1 min-h-0">

      {/* Left Sidebar: Conversations */}
      <div className={`w-full lg:w-[320px] xl:w-[380px] bg-white rounded-2xl shadow-sm border border-gray-100 flex-col shrink-0 ${activeChatId ? "hidden lg:flex" : "flex"}`}>

        {/* Header */}
        <div className="p-4 md:p-5 border-b border-gray-100 flex flex-col gap-3 md:gap-4 shrink-0">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <h2 className="text-[16px] md:text-[17px] font-bold text-[#163f5f]">Conversations</h2>
              {pagination?.totalCount !== undefined && (
                <span className="text-[11px] font-semibold bg-[#163f5f]/10 text-[#163f5f] px-2 py-0.5 rounded-full">
                  {pagination.totalCount}
                </span>
              )}
            </div>
          </div>

          {/* Search & Filter Button */}
          <div className="flex items-center gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search..."
                className="w-full bg-[#f8fafc] border border-gray-200 rounded-xl pl-10 pr-8 py-2 md:py-2.5 text-xs md:text-sm focus:outline-none focus:ring-2 focus:ring-[#163f5f]/20 focus:border-[#163f5f] transition-all"
              />
              {searchTerm && (
                <button
                  type="button"
                  onClick={() => setSearchTerm("")}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 p-0.5 cursor-pointer"
                  title="Clear search"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={() => setIsFilterOpen((prev) => !prev)}
              className={`p-2 md:p-2.5 rounded-xl border transition-all flex items-center justify-center relative cursor-pointer ${isFilterOpen || hasActiveFilters
                ? "bg-[#163f5f] text-white border-[#163f5f] shadow-xs"
                : "bg-[#f8fafc] text-gray-500 border-gray-200 hover:bg-gray-100 hover:text-gray-700"
                }`}
              title="Filters & sorting"
            >
              <SlidersHorizontal className="w-4 h-4" />
              {hasActiveFilters && (
                <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white" />
              )}
            </button>
          </div>

          {/* Expandable Filter Box */}
          {isFilterOpen && (
            <div className="p-3 bg-[#f8fafc] rounded-xl border border-gray-200 flex flex-col gap-2.5 text-xs animate-in fade-in duration-200">
              <div className="flex items-center justify-between pb-1.5 border-b border-gray-200">
                <span className="font-bold text-[#163f5f] text-[12px]">Filter & Sort</span>
                {hasActiveFilters && (
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="text-red-500 hover:text-red-600 text-[11px] font-semibold flex items-center gap-1 cursor-pointer"
                  >
                    <RotateCcw className="w-3 h-3" />
                    Reset
                  </button>
                )}
              </div>

              <div className="grid grid-cols-2 gap-2">
                {/* Sort */}
                <div className="flex flex-col gap-1">
                  <label className="text-gray-500 font-semibold text-[11px]">Sort By</label>
                  <select
                    value={sortBy}
                    onChange={(e) => {
                      setSortBy(e.target.value as "desc" | "asc");
                      setPage(1);
                    }}
                    className="bg-white border border-gray-200 rounded-lg px-2 py-1.5 text-xs text-gray-700 outline-none focus:border-[#163f5f] transition-all cursor-pointer"
                  >
                    <option value="desc">Newest</option>
                    <option value="asc">Oldest</option>
                  </select>
                </div>

                {/* Limit */}
                <div className="flex flex-col gap-1 ">
                  <label className="text-gray-500 font-semibold text-[11px]">Per Page</label>
                  <select
                    value={limit}
                    onChange={(e) => {
                      setLimit(Number(e.target.value));
                      setPage(1);
                    }}
                    className="bg-white border border-gray-200 rounded-lg px-2 py-1.5 text-xs text-gray-700 outline-none focus:border-[#163f5f] transition-all cursor-pointer"
                  >
                    <option value="10">10 tickets</option>
                    <option value="20">20 tickets</option>
                    <option value="50">50 tickets</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {/* Tabs */}
          <div className="flex items-center justify-between border-b border-gray-100 px-1 overflow-x-auto scrollbar-hide gap-4">
            {TABS.map((tab) => (
              <button
                key={tab.value}
                onClick={() => handleTabChange(tab.value)}
                className={`pb-2 md:pb-2.5 text-[12px] md:text-[13px] font-bold transition-colors relative cursor-pointer whitespace-nowrap ${activeTab === tab.value ? "text-active" : "text-gray-400 hover:text-gray-600"
                  }`}
              >
                {tab.label}
                {activeTab === tab.value && (
                  <div className="absolute bottom-0 left-0 w-full h-[3px] bg-active rounded-t-full" />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* List */}
        <div className="flex-1 overflow-y-auto scrollbar-hide min-h-0">
          {isLoading ? (
            <div className="flex flex-col gap-3 p-4">
              {[1, 2, 3, 4, 5].map((n) => (
                <div key={n} className="flex items-center gap-3 animate-pulse">
                  <div className="w-10 h-10 rounded-full bg-gray-200 shrink-0" />
                  <div className="flex-1 flex flex-col gap-2">
                    <div className="h-3.5 bg-gray-200 rounded w-1/2" />
                    <div className="h-2.5 bg-gray-100 rounded w-3/4" />
                  </div>
                </div>
              ))}
            </div>
          ) : tickets.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 px-4 text-center">
              <Search className="w-8 h-8 text-gray-300 mb-2" />
              <p className="text-sm font-semibold text-gray-600">No conversations found</p>
              <p className="text-xs text-gray-400 mt-0.5">Try adjusting your search or filters</p>
            </div>
          ) : (
            tickets.map((chat) => {
              const user = getTicketUser(chat);
              return (
                <div
                  key={chat.id}
                  onClick={() => setActiveChatId(chat.id)}
                  className={`flex items-start gap-3 p-4 md:p-5 border-b border-gray-50 cursor-pointer transition-colors ${chat.id === activeChatId
                    ? "bg-[#f8fafc] border-l-4 border-l-[#163f5f]"
                    : "hover:bg-gray-50 border-l-4 border-l-transparent"
                    }`}
                >
                  <div className="w-10 h-10 md:w-11 md:h-11 rounded-full flex items-center justify-center text-white font-bold text-[12px] md:text-[13px] shrink-0 bg-[#163f5f] shadow-sm overflow-hidden">
                    {user.photo ? (
                      <img src={user.photo} alt={user.name} className="w-full h-full object-cover" />
                    ) : (
                      getInitials(user.name)
                    )}
                  </div>

                  <div className="flex-1 min-w-0 flex flex-col gap-1 md:gap-1.5 mt-0.5">
                    <div className="flex items-center justify-between">
                      <h3
                        className={`text-[13px] md:text-[14px] font-bold truncate ${chat.id === activeChatId ? "text-[#163f5f]" : "text-gray-800"
                          }`}
                      >
                        {user.name}
                      </h3>
                      {chat.createdAt && (
                        <span
                          className={`text-[10px] md:text-[11px] ${chat.id === activeChatId ? "text-[#163f5f] font-bold" : "text-gray-400 font-medium"
                            }`}
                        >
                          {new Date(chat.lastMessageAt || chat.createdAt).toLocaleTimeString([], {
                            hour: "2-digit",
                            minute: "2-digit",
                          })}
                        </span>
                      )}
                    </div>

                    <p
                      className={`text-[12px] md:text-[13px] truncate pr-4 ${chat.id === activeChatId ? "text-gray-600 font-medium" : "text-gray-400"
                        }`}
                    >
                      {chat.subject || "No subject"}
                    </p>

                    <div className="flex items-center justify-between mt-1">
                      <span
                        className={`text-[10px] md:text-[11px] font-bold ${chat.priority === "URGENT"
                          ? "text-red-500"
                          : chat.priority === "NORMAL"
                            ? "text-green-500"
                            : chat.priority === "LOW"
                              ? "text-yellow-500"
                              : "text-orange-400"
                          }`}
                      >
                        {chat.priority}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Pagination Footer */}
        {pagination && pagination.totalPages > 1 && (
          <div className="p-3 px-4 border-t border-gray-100 flex items-center justify-between bg-white text-xs text-gray-500 shrink-0 select-none">
            <span className="text-[11px] text-gray-500">
              Page <span className="font-semibold text-[#163f5f]">{page}</span> of{" "}
              <span className="font-semibold text-[#163f5f]">{pagination.totalPages}</span>
            </span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setPage((p) => Math.max(p - 1, 1))}
                disabled={page <= 1}
                className="w-7 h-7 flex items-center justify-center rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50 disabled:opacity-30 disabled:pointer-events-none transition-all cursor-pointer"
                title="Previous page"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setPage((p) => Math.min(p + 1, pagination.totalPages))}
                disabled={page >= pagination.totalPages}
                className="w-7 h-7 flex items-center justify-center rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50 disabled:opacity-30 disabled:pointer-events-none transition-all cursor-pointer"
                title="Next page"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Middle: Chat Window */}
      <div className={`flex-1 bg-white rounded-2xl shadow-sm border border-gray-100 flex-col  ${!activeChatId ? "hidden lg:flex" : "flex"}`}>

        {/* Chat Header */}
        <div className="p-3 md:p-4 px-4 md:px-6 border-b border-gray-100 flex items-center justify-between bg-white shrink-0">
          {activeChat ? (
            (() => {
              const activeUser = getTicketUser(activeChat);
              return (
                <>
                  <div className="flex items-center gap-2 md:gap-4">
                    <button
                      onClick={() => setActiveChatId(null)}
                      className="lg:hidden w-8 h-8 flex items-center justify-center text-gray-500 hover:bg-gray-50 rounded-full cursor-pointer"
                    >
                      <ArrowLeft className="w-5 h-5" />
                    </button>
                    <div className="w-9 h-9 md:w-11 md:h-11 rounded-full flex items-center justify-center text-white font-bold text-[12px] md:text-sm shadow-sm bg-[#163f5f] overflow-hidden">
                      {activeUser.photo ? (
                        <img src={activeUser.photo} alt={activeUser.name} className="w-full h-full object-cover" />
                      ) : (
                        getInitials(activeUser.name)
                      )}
                    </div>
                    <div className="flex flex-col">
                      <h2 className="text-[14px] md:text-[16px] font-bold text-[#163f5f]">{activeUser.name}</h2>
                    </div>
                  </div>

                  <div className="flex items-center gap-1 md:gap-3">
                    <button
                      onClick={() => setIsDetailsModalOpen(true)}
                      className="w-8 h-8 md:w-9 md:h-9 flex items-center justify-center text-gray-400 hover:text-gray-600 transition-colors rounded-full hover:bg-gray-50 border border-transparent cursor-pointer">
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
              );
            })()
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
              <ChatMessages ticketId={activeChat.id} requesterId={activeChat.userId as string} />
            </>
          )}
        </div>

        {/* Chat Input */}
        {activeChat && (
          <div className="p-3 md:p-5 bg-white border-t border-gray-100 shrink-0">
            {selectedFile && (
              <div className="mb-2 flex items-center gap-2 px-3 py-1.5 bg-[#f0f4f8] rounded-lg text-xs text-[#163f5f] w-fit max-w-full">
                <Paperclip className="w-3.5 h-3.5 shrink-0" />
                <span className="truncate max-w-[200px]">{selectedFile.name}</span>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedFile(null);
                    if (fileInputRef.current) {
                      fileInputRef.current.value = "";
                    }
                  }}
                  className="hover:text-red-500 cursor-pointer ml-1"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
            <div className="flex items-center gap-1 md:gap-2 bg-[#f8fafc] p-2 md:p-2.5 rounded-xl md:rounded-2xl border border-gray-200 focus-within:border-[#163f5f] focus-within:ring-1 focus-within:ring-[#163f5f] transition-all">
              <input
                type="file"
                ref={fileInputRef}
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) setSelectedFile(file);
                }}
              />
              <button 
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="p-1.5 md:p-2 text-gray-400 hover:text-[#163f5f] transition-colors rounded-xl hover:bg-white shadow-sm cursor-pointer"
              >
                <Paperclip className="w-4 h-4 md:w-5 md:h-5" />
              </button>

              <input
                type="text"
                placeholder="Type a message..."
                className="flex-1 min-w-0 bg-transparent border-none focus:outline-none text-[13px] md:text-[14px] px-2 md:px-3 text-gray-700 font-medium placeholder:font-normal"
                value={messageText}
                onChange={(e) => setMessageText(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    handleSendMessage();
                  }
                }}
              />

              <button 
                type="button"
                onClick={handleSendMessage}
                disabled={isSendingMessages || (!messageText.trim() && !selectedFile)}
                className="w-9 h-9 md:w-11 md:h-11 shrink-0 rounded-xl bg-[#163f5f] text-white flex items-center justify-center hover:bg-[#163f5f]/90 transition-colors shadow-md ml-1 md:ml-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Send className="w-4 h-4 md:w-5 md:h-5 ml-0.5 md:ml-1" />
              </button>
            </div>
          </div>
        )}

      </div>
      <TicketDetailsModal
        isOpen={isDetailsModalOpen}
        onClose={() => setIsDetailsModalOpen(false)}
        ticketId={activeChatId}
      />

    </div>
  );
}
