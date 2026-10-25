import { Search, MoreHorizontal, X, Paperclip, Send, ArrowLeft, SlidersHorizontal, ChevronLeft, ChevronRight, UserPlus, CheckCircle2, Lock, RotateCcw, Loader2 } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import { useGetAllTickets, useSendMessage } from "../../hooks/useTickets";
import type { Priority, Ticket, TicketStatus } from "../../../../types/tickets";
import TicketDetailsModal from "../../../../components/models/Tickets/ticketDetailsModal";
import AssignTicketModal from "../../../../components/models/Tickets/AssignTicketModal";
import CloseTicketModal from "../../../../components/models/Tickets/CloseTicketModal";
import TicketStatusDropdown from "./TicketStatusDropdown";
import ChatMessages from "./ChatMessages";

const getInitials = (name?: string | null): string => {
  if (!name || typeof name !== "string") return "?";
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "?";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
};

const getTicketUser = (ticket?: Ticket | null) => {
  const user = ticket?.user;
  return {
    name: user?.fullName || "User",
    photo: user?.profilePhoto,
    email: user?.email || "",
  };
};

export default function SupportChat() {
  const { t } = useTranslation();
  const tabs: { label: string; value: "All" | TicketStatus }[] = [
    { label: t("support.tabs.all"), value: "All" },
    { label: t("support.tabs.open"), value: "OPEN" },
    { label: t("support.tabs.inProgress"), value: "IN_PROGRESS" },
    { label: t("support.tabs.resolved"), value: "RESOLVED" },
    { label: t("support.tabs.closed"), value: "CLOSED" },
  ];

  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [activeTab, setActiveTab] = useState<"All" | TicketStatus>("All");
  const [priorityFilter, setPriorityFilter] = useState<"all" | Priority>("all");
  const [sortBy, setSortBy] = useState<"desc" | "asc">("desc");
  const [page, setPage] = useState<number>(1);
  const [limit, setLimit] = useState<number>(10);
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const [activeChatId, setActiveChatId] = useState<string | null>(null);

  const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);
  const [isAssignModalOpen, setIsAssignModalOpen] = useState(false);
  const [isCloseModalOpen, setIsCloseModalOpen] = useState(false);
  const [ticketToAssign, setTicketToAssign] = useState<Ticket | null>(null);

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


  const [refreshTrigger, setRefreshTrigger] = useState(0);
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
          setRefreshTrigger((prev) => prev + 1);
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
              <h2 className="text-[16px] md:text-[17px] font-bold text-[#163f5f]">{t("support.tickets")}</h2>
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
              <Search className="absolute start-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder={t("support.searchPlaceholder")}
                className="w-full bg-[#f8fafc] border border-gray-200 rounded-xl ps-10 pe-8 py-2 md:py-2.5 text-xs md:text-sm focus:outline-none focus:ring-2 focus:ring-[#163f5f]/20 focus:border-[#163f5f] transition-all"
              />
              {searchTerm && (
                <button
                  type="button"
                  onClick={() => setSearchTerm("")}
                  className="absolute end-2.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 p-0.5 cursor-pointer"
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
              title={t("support.filterAndSort")}
            >
              <SlidersHorizontal className="w-4 h-4" />
              {hasActiveFilters && (
                <span className="absolute -top-1 -end-1 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white" />
              )}
            </button>
          </div>

          {/* Expandable Filter Box */}
          {isFilterOpen && (
            <div className="p-3 bg-[#f8fafc] rounded-xl border border-gray-200 flex flex-col gap-2.5 text-xs animate-in fade-in duration-200">
              <div className="flex items-center justify-between pb-1.5 border-b border-gray-200">
                <span className="font-bold text-[#163f5f] text-[12px]">{t("support.filterAndSort")}</span>
                {hasActiveFilters && (
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="text-red-500 hover:text-red-600 text-[11px] font-semibold flex items-center gap-1 cursor-pointer"
                  >
                    <RotateCcw className="w-3 h-3" />
                    {t("support.reset")}
                  </button>
                )}
              </div>

              <div className="grid grid-cols-2 gap-2">
                {/* Sort */}
                <div className="flex flex-col gap-1">
                  <label className="text-gray-500 font-semibold text-[11px]">{t("support.sortBy")}</label>
                  <select
                    value={sortBy}
                    onChange={(e) => {
                      setSortBy(e.target.value as "desc" | "asc");
                      setPage(1);
                    }}
                    className="bg-white border border-gray-200 rounded-lg px-2 py-1.5 text-xs text-gray-700 outline-none focus:border-[#163f5f] transition-all cursor-pointer"
                  >
                    <option value="desc">{t("support.newest")}</option>
                    <option value="asc">{t("support.oldest")}</option>
                  </select>
                </div>

                {/* Limit */}
                <div className="flex flex-col gap-1 ">
                  <label className="text-gray-500 font-semibold text-[11px]">{t("support.perPage")}</label>
                  <select
                    value={limit}
                    onChange={(e) => {
                      setLimit(Number(e.target.value));
                      setPage(1);
                    }}
                    className="bg-white border border-gray-200 rounded-lg px-2 py-1.5 text-xs text-gray-700 outline-none focus:border-[#163f5f] transition-all cursor-pointer"
                  >
                    <option value="10">{t("support.ticketsPerPage", { count: 10 })}</option>
                    <option value="20">{t("support.ticketsPerPage", { count: 20 })}</option>
                    <option value="50">{t("support.ticketsPerPage", { count: 50 })}</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {/* Tabs */}
          <div className="flex items-center justify-between border-b border-gray-100 px-1 overflow-x-auto scrollbar-hide gap-4">
            {tabs.map((tab) => (
              <button
                key={tab.value}
                onClick={() => handleTabChange(tab.value)}
                className={`pb-2 md:pb-2.5 text-[12px] md:text-[13px] font-bold transition-colors relative cursor-pointer whitespace-nowrap ${activeTab === tab.value ? "text-active" : "text-gray-400 hover:text-gray-600"
                  }`}
              >
                {tab.label}
                {activeTab === tab.value && (
                  <div className="absolute bottom-0 start-0 w-full h-[3px] bg-active rounded-t-full" />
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
              <p className="text-sm font-semibold text-gray-600">{t("support.noTicketsFound")}</p>
              <p className="text-xs text-gray-400 mt-0.5">{t("support.adjustSearch")}</p>
            </div>
          ) : (
            tickets.map((chat) => {
              const user = getTicketUser(chat);
              const staff = chat.staff;

              return (
                <div
                  key={chat.id}
                  onClick={() => setActiveChatId(chat.id)}
                  className={`flex items-start gap-3 p-4 md:p-5 border-b border-gray-50 cursor-pointer transition-colors ${chat.id === activeChatId
                    ? "bg-[#f8fafc] border-s-4 border-s-[#163f5f]"
                    : "hover:bg-gray-50 border-s-4 border-s-transparent"
                    }`}
                >
                  {/* Requester Avatar with assignment dot indicator */}
                  <div className="relative shrink-0">
                    <div className="w-10 h-10 md:w-11 md:h-11 rounded-full flex items-center justify-center text-white font-bold text-[12px] md:text-[13px] bg-[#163f5f] shadow-sm overflow-hidden">
                      {user.photo ? (
                        <img src={user.photo} alt={user.name} className="w-full h-full object-cover" />
                      ) : (
                        getInitials(user.name)
                      )}
                    </div>
                    {/* Visual indicator for assignment status */}
                    <span
                      className={`absolute -bottom-0.5 -end-0.5 w-3 h-3 rounded-full border-2 border-white ${staff ? "bg-emerald-500" : "bg-amber-400"
                        }`}
                      title={staff ? t("support.assigned") : t("support.unassigned")}
                    />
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
                      className={`text-[12px] md:text-[13px] truncate pe-4 ${chat.id === activeChatId ? "text-gray-600 font-medium" : "text-gray-400"
                        }`}
                    >
                      {chat.subject || t("support.noSubject")}
                    </p>

                    <div className="flex items-center justify-between mt-1 gap-2">
                      <div className="flex items-center gap-1.5 flex-wrap">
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

                        <span
                          className={`text-[9px] px-1.5 py-0.5 rounded font-semibold tracking-wide uppercase ${chat.status === "OPEN"
                            ? "bg-blue-50 text-blue-700 border border-blue-200/60"
                            : chat.status === "IN_PROGRESS"
                              ? "bg-amber-50 text-amber-700 border border-amber-200/60"
                              : chat.status === "RESOLVED"
                                ? "bg-emerald-50 text-emerald-700 border border-emerald-200/60"
                                : "bg-gray-100 text-gray-600 border border-gray-200/60"
                            }`}
                        >
                          {chat.status.replace("_", " ")}
                        </span>
                      </div>

                      {/* Assignment Action: only shown if ticket is not yet assigned */}
                      {!staff && (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setTicketToAssign(chat);
                            setIsAssignModalOpen(true);
                          }}
                          className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-semibold bg-[#163f5f]/10 text-[#163f5f] hover:bg-[#163f5f] hover:text-white transition-all cursor-pointer shadow-2xs"
                          title={t("support.assign")}
                        >
                          <UserPlus className="w-2.5 h-2.5 shrink-0" />
                          <span>{t("support.assign")}</span>
                        </button>
                      )}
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
              {t("table.page")} <span className="font-semibold text-[#163f5f]">{page}</span> {t("table.of")}{" "}
              <span className="font-semibold text-[#163f5f]">{pagination.totalPages}</span>
            </span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setPage((p) => Math.max(p - 1, 1))}
                disabled={page <= 1}
                className="w-7 h-7 flex items-center justify-center rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50 disabled:opacity-30 disabled:pointer-events-none transition-all cursor-pointer"
                title={t("table.previous")}
              >
                <ChevronLeft className="w-4 h-4 rtl:rotate-180" />
              </button>
              <button
                type="button"
                onClick={() => setPage((p) => Math.min(p + 1, pagination.totalPages))}
                disabled={page >= pagination.totalPages}
                className="w-7 h-7 flex items-center justify-center rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50 disabled:opacity-30 disabled:pointer-events-none transition-all cursor-pointer"
                title={t("table.next")}
              >
                <ChevronRight className="w-4 h-4 rtl:rotate-180" />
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
                    <div className="flex flex-col min-w-0">
                      <div className="flex items-center gap-2">
                        <h2 className="text-[14px] md:text-[16px] font-bold text-[#163f5f] truncate">{activeUser.name}</h2>
                        <span className="text-[11px] font-semibold bg-[#163f5f]/10 text-[#163f5f] px-2 py-0.5 rounded-md shrink-0">
                          #{activeChat.ticketNumber}
                        </span>
                      </div>
                      {activeChat.subject && (
                        <p className="text-[11px] text-gray-400 truncate max-w-[160px] sm:max-w-xs">{activeChat.subject}</p>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 md:gap-2">
                    {/* Status & Close Actions */}
                    {activeChat.status !== "CLOSED" && !activeChat.closedAt ? (
                      <>
                        <TicketStatusDropdown
                          ticketId={activeChat.id}
                          currentStatus={activeChat.status}
                        />

                        <button
                          type="button"
                          onClick={() => setIsCloseModalOpen(true)}
                          className="flex items-center gap-1.5 px-2.5 md:px-3 py-1.5 rounded-xl text-xs font-semibold text-rose-600 bg-rose-50 hover:bg-rose-100 border border-rose-200/70 transition-all cursor-pointer shadow-2xs"
                          title={t("common.close")}
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                          <span className="hidden sm:inline">{t("common.close")}</span>
                        </button>
                      </>
                    ) : (
                      <div className="flex items-center gap-1.5 px-2.5 md:px-3 py-1.5 rounded-xl text-xs font-semibold text-gray-500 bg-gray-100 border border-gray-200 select-none cursor-default">
                        <Lock className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                        <span className="hidden sm:inline">{t("support.statuses.closed")}</span>
                      </div>
                    )}

                    {/* Header: Clickable Assign button only if unassigned */}
                    {!activeChat.staff && (
                      <button
                        type="button"
                        onClick={() => {
                          setTicketToAssign(activeChat);
                          setIsAssignModalOpen(true);
                        }}
                        className="flex items-center gap-1.5 px-2.5 md:px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer bg-[#163f5f] text-white hover:bg-[#163f5f]/90 shadow-xs"
                        title={t("support.assign")}
                      >
                        <UserPlus className="w-3.5 h-3.5 shrink-0" />
                        <span>{t("support.assign")}</span>
                      </button>
                    )}


                    <button
                      onClick={() => setIsDetailsModalOpen(true)}
                      className="w-8 h-8 md:w-9 md:h-9 flex items-center justify-center text-gray-400 hover:text-gray-600 transition-colors rounded-full hover:bg-gray-50 border border-transparent cursor-pointer"
                      title={t("common.details")}
                    >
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
              <h3 className="text-lg font-bold text-[#163f5f] mb-1">{t("support.noTicketSelected")}</h3>
              <p className="text-sm text-gray-400">{t("support.chooseTicket")}</p>
            </div>
          )}
        </div>

        {/* Chat Messages */}
        <div className="flex-1 bg-[#f8fafc] flex flex-col min-h-0 overflow-hidden relative">
          {activeChat && (
            <ChatMessages
              ticketId={activeChat.id}
              requesterId={activeChat.userId as string}
              refreshTrigger={refreshTrigger}
              isClosed={activeChat.status === "CLOSED"}
            />
          )}
        </div>

        {/* Chat Input or Closed Notice */}
        {activeChat && (
          activeChat.status === "CLOSED" ? (
            <div className="p-3.5 md:p-4 bg-gray-50 border-t border-gray-200 flex items-center justify-center gap-2 text-gray-500 text-xs md:text-sm shrink-0 select-none">
              <Lock className="w-4 h-4 text-gray-400 shrink-0" />
              <span>{t("support.ticketClosedNotice")}</span>
            </div>
          ) : (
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
                  placeholder={t("support.typeMessage")}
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
                  className="w-9 h-9 md:w-11 md:h-11 shrink-0 rounded-xl bg-[#163f5f] text-white flex items-center justify-center hover:bg-[#163f5f]/90 transition-colors shadow-md ms-1 md:ms-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSendingMessages ? (
                    <Loader2 className="w-4 h-4 md:w-5 md:h-5 animate-spin" />
                  ) : (
                    <Send className="w-4 h-4 md:w-5 md:h-5 ms-0.5 md:ms-1 rtl:rotate-180" />
                  )}
                </button>
              </div>
            </div>
          )
        )}

      </div>
      {/* Modals */}
      <TicketDetailsModal
        isOpen={isDetailsModalOpen}
        onClose={() => setIsDetailsModalOpen(false)}
        ticketId={activeChatId}
      />
      {ticketToAssign && (
        <AssignTicketModal
          isOpen={isAssignModalOpen}
          onClose={() => {
            setIsAssignModalOpen(false);
            setTicketToAssign(null);
          }}
          ticketId={ticketToAssign.id}
          ticketNumber={ticketToAssign.ticketNumber}
          currentStaffId={ticketToAssign.staff?.id}
          currentStaffName={ticketToAssign.staff?.fullName}
        />
      )}
      {activeChat && (
        <CloseTicketModal
          isOpen={isCloseModalOpen}
          onClose={() => setIsCloseModalOpen(false)}
          ticketId={activeChat.id}
          ticketNumber={activeChat.ticketNumber}
          ticketSubject={activeChat.subject}
        />
      )}

    </div>
  );
}
