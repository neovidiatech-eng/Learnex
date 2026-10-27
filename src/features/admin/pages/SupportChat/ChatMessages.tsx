import { useState, useEffect, useRef, useCallback } from "react";
import { Loader2, FileText } from "lucide-react";
import { useTranslation } from "react-i18next";
import { getMessagesByTicketId } from "../../services/ticketsService";
import type { Message } from "../../../../types/tickets";
import { baseURL } from "../../../../const";

interface ChatMessagesProps {
    ticketId: string;
    requesterId: string;
    refreshTrigger?: number;
    isClosed?: boolean;
}

const formatSize = (bytes: number) => {
    if (bytes < 1024) return bytes + "B";
    if (bytes < 1048576) return (bytes / 1024).toFixed(1) + "KB";
    return (bytes / 1048576).toFixed(1) + "MB";
};

const formatMessageTime = (dateStr?: string) => {
    if (!dateStr) return "";
    try {
        const date = new Date(dateStr);
        return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    } catch {
        return "";
    }
};

const getFileUrl = (storageKey?: string) => {
    if (!storageKey) return "#";
    if (storageKey.startsWith("http://") || storageKey.startsWith("https://")) {
        return storageKey;
    }
    const cleanBase = baseURL.endsWith("/") ? baseURL.slice(0, -1) : baseURL;
    const cleanKey = storageKey.startsWith("/") ? storageKey.slice(1) : storageKey;
    return `${cleanBase}/${cleanKey}`;
};

const mergeMessages = (prev: Message[], incoming: Message[]): Message[] => {
    const map = new Map<string, Message>();
    for (const msg of prev) {
        if (msg.id) map.set(msg.id, msg);
    }
    for (const msg of incoming) {
        if (msg.id) map.set(msg.id, msg);
    }
    const merged = Array.from(map.values());
    merged.sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());

    if (merged.length === prev.length && merged.every((m, idx) => m.id === prev[idx]?.id)) {
        return prev;
    }
    return merged;
};

export default function ChatMessages({ ticketId, requesterId, refreshTrigger, isClosed }: ChatMessagesProps) {
    const { t } = useTranslation();
    const [messages, setMessages] = useState<Message[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [isLoadingMore, setIsLoadingMore] = useState(false);
    const [hasMore, setHasMore] = useState(true);

    const containerRef = useRef<HTMLDivElement>(null);
    const messageEndRef = useRef<HTMLDivElement>(null);
    const isFirstLoadRef = useRef(true);

    const scrollToBottom = (smooth = true) => {
        messageEndRef.current?.scrollIntoView({ behavior: smooth ? "smooth" : "auto" });
    };

    const isNearBottom = () => {
        if (!containerRef.current) return true;
        const { scrollHeight, scrollTop, clientHeight } = containerRef.current;
        return scrollHeight - scrollTop - clientHeight < 150;
    };

    const fetchLatestMessages = useCallback(async (forceScroll = false) => {
        if (!ticketId) return;
        try {
            const response = await getMessagesByTicketId({
                ticketId,
                limit: 20,
            });
            const newMessages = response.data?.data ?? [];
            if (newMessages.length > 0) {
                const shouldScroll = forceScroll || isNearBottom();
                setMessages((prev) => {
                    const merged = mergeMessages(prev, newMessages);
                    if (merged !== prev && shouldScroll) {
                        setTimeout(() => scrollToBottom(true), 60);
                    }
                    return merged;
                });
            }
        } catch (error) {
            console.error("Error fetching latest messages:", error);
        }
    }, [ticketId]);

    // Initial load when ticket changes
    useEffect(() => {
        let isMounted = true;
        isFirstLoadRef.current = true;

        const fetchInitialMessages = async () => {
            setIsLoading(true);
            setMessages([]);

            try {
                const response = await getMessagesByTicketId({
                    ticketId,
                    limit: 20,
                });

                if (isMounted) {
                    const newMessages = response.data?.data ?? [];
                    const sorted = [...newMessages].sort(
                        (a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
                    );
                    setMessages(sorted);
                    setHasMore(sorted.length >= 20);
                }
            } catch (error) {
                console.error("Error fetching messages:", error);
            } finally {
                if (isMounted) setIsLoading(false);
            }
        };

        if (ticketId) {
            fetchInitialMessages();
        }

        return () => {
            isMounted = false;
        };
    }, [ticketId]);

    // Scroll to bottom on first load
    useEffect(() => {
        if (!isLoading && messages.length > 0 && isFirstLoadRef.current) {
            scrollToBottom(false);
            isFirstLoadRef.current = false;
        }
    }, [isLoading, messages]);

    // Refresh when a new message is sent by the user
    useEffect(() => {
        if (refreshTrigger && refreshTrigger > 0) {
            fetchLatestMessages(true);
        }
    }, [refreshTrigger, fetchLatestMessages]);

    // Background polling for new messages every 4 minutes (if ticket is active)
    useEffect(() => {
        if (!ticketId || isClosed) return;

        const FOUR_MINUTES = 4 * 60 * 1000;
        const interval = setInterval(() => {
            if (typeof document !== "undefined" && !document.hidden) {
                fetchLatestMessages(false);
            }
        }, FOUR_MINUTES);

        return () => clearInterval(interval);
    }, [ticketId, isClosed, fetchLatestMessages]);



    const handleLoadMore = async () => {
        if (isLoadingMore || !hasMore || messages.length === 0) return;

        setIsLoadingMore(true);
        const oldestMessages = messages[0];

        try {
            const response = await getMessagesByTicketId({
                ticketId,
                createdAt: oldestMessages?.createdAt,
                id: oldestMessages.id,
                limit: 20,
            });
            const olderMessages = response.data?.data ?? [];
            if (olderMessages.length > 0) {
                setMessages((prev) => mergeMessages(prev, olderMessages));
                setHasMore(olderMessages.length >= 20);
            } else {
                setHasMore(false);
            }
        } catch (error) {
            console.error("Error loading more messages", error);
        } finally {
            setIsLoadingMore(false);
        }
    };

    return (
        <div
            ref={containerRef}
            className="flex-1 overflow-y-auto scrollbar-hide p-4 md:p-5 bg-[#f8fafc] flex flex-col gap-4 min-h-0"
        >
            {/* Loading older messages button */}
            {hasMore && !isLoading && messages.length > 0 && (
                <div className="flex justify-center my-1">
                    <button
                        onClick={handleLoadMore}
                        disabled={isLoadingMore}
                        className="text-xs font-semibold text-[#163f5f] bg-white border border-gray-200 px-3.5 py-1.5 rounded-full shadow-xs hover:bg-gray-50 disabled:opacity-50 flex items-center gap-1.5 transition-colors cursor-pointer"
                    >
                        {isLoadingMore ? (
                            <>
                                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                                <span>{t("support.loadingOlderMessages")}</span>
                            </>
                        ) : (
                            <span>{t("support.loadOlderMessages")}</span>
                        )}
                    </button>
                </div>
            )}

            {/* Today Badge */}
            {!isLoading && messages.length > 0 && (
                <div className="flex justify-center my-1">
                    <span className="px-3 md:px-4 py-1 md:py-1.5 bg-white border border-gray-100 rounded-full text-[11px] md:text-[12px] font-bold text-gray-400 shadow-sm">
                        {t("support.today")}
                    </span>
                </div>
            )}
            {/* First Loading*/}
            {isLoading && (
                <div className="flex-1 flex flex-col items-center justify-center p-8 text-gray-400">
                    <Loader2 className="w-8 h-8 animate-spin text-[#163f5f] mb-2" />
                    <span className="text-sm font-medium">{t("support.loadingMessages")}</span>
                </div>
            )}
            {/*No Messages*/}
            {!isLoading && messages.length === 0 && (
                <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
                    <p className="text-sm font-bold text-gray-500">{t("support.noMessagesYet")}</p>
                    <p className="text-xs text-gray-400 mt-1">{t("support.startConversationPrompt")}</p>
                </div>
            )}
            {/* Messages List*/}
            {!isLoading &&
                messages.map((msg) => {
                    // determine if the message is sent by the support or the client who owns the ticket
                    const isMe = msg.senderId !== requesterId;
                    return (
                        <div
                            key={msg.id}
                            className={`flex flex-col max-w-[85%] md:max-w-[70%] ${isMe ? "self-end items-end" : "self-start items-start"
                                }`}
                        >
                            {/* The sender's name appears in the client's messages */}
                            {!isMe && msg.sender?.fullName && (
                                <span className="text-[11px] font-semibold text-gray-500 mb-1 px-1">
                                    {msg.sender.fullName}
                                </span>
                            )}
                            {/* Message Bubble */}
                            <div
                                className={`p-3 md:p-4 rounded-2xl shadow-xs ${isMe
                                    ? "bg-[#163f5f] text-white rounded-tr-xs"
                                    : "bg-white border border-gray-100 text-gray-800 rounded-tl-xs"
                                    }`}
                            >
                                {/* Message Text */}
                                {msg.body && (
                                    <p className="text-[13px] md:text-[14px] leading-relaxed whitespace-pre-wrap break-words">
                                        {msg.body}
                                    </p>
                                )}
                                {/* Attachments (images or files) */}
                                {msg.attachments && msg.attachments.length > 0 && (
                                    <div
                                        className={`mt-2 flex flex-col gap-2 ${msg.body
                                            ? "pt-2 border-t " + (isMe ? "border-white/20" : "border-gray-100")
                                            : ""
                                            }`}
                                    >
                                        {msg.attachments.map((att) => {
                                            const isImage = att.mimeType?.startsWith("image/");
                                            const fileUrl = getFileUrl(att.storageKey);
                                            return isImage ? (
                                                <a
                                                    key={att.id}
                                                    href={fileUrl}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="block overflow-hidden rounded-xl border border-black/10 hover:opacity-95 transition-opacity"
                                                >
                                                    <img
                                                        src={fileUrl}
                                                        alt={att.fileName}
                                                        className="max-h-60 max-w-full object-cover rounded-xl"
                                                        loading="lazy"
                                                    />
                                                </a>
                                            ) : (
                                                <a
                                                    key={att.id}
                                                    href={fileUrl}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className={`flex items-center gap-2.5 p-2 rounded-xl text-xs transition-colors ${isMe
                                                        ? "bg-white/10 hover:bg-white/20 text-white"
                                                        : "bg-gray-50 hover:bg-gray-100 text-gray-700 border border-gray-200"
                                                        }`}
                                                >
                                                    <FileText className="w-4 h-4 shrink-0" />
                                                    <div className="flex-1 min-w-0">
                                                        <p className="font-medium truncate">{att.fileName}</p>
                                                        <p className="text-[10px] opacity-75">{formatSize(att.size)}</p>
                                                    </div>
                                                </a>
                                            );
                                        })}
                                    </div>
                                )}
                            </div>
                            {/* Message Time */}
                            <div className="flex items-center gap-1.5 mt-1 px-1">
                                <span className="text-[10px] md:text-[11px] text-gray-400 font-medium">
                                    {formatMessageTime(msg.createdAt)}
                                </span>
                            </div>
                        </div>
                    );
                })}
            {/* Scroll Button */}
            <div ref={messageEndRef} />
        </div>
    );
}

