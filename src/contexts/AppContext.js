import React, { createContext, useContext, useMemo, useState } from "react";
import { events as baseEvents, homeSections, initialChatThreads } from "../data/mockData";
import { createDefaultFilters } from "../data/eventUtils.js";
import {
  buildInitialTicketSelections,
  calculateTicketTotal,
  formatAttendeeCount,
  getEventsByIds,
} from "../data/eventUtils.js";

const AppContext = createContext(null);

const initialRoute = { name: "Landing" };

export function AppProvider({ children }) {
  const [stack, setStack] = useState([initialRoute]);
  const [tab, setTab] = useState("Events");
  const [chatTab, setChatTab] = useState("Events");
  const [role, setRole] = useState("student");
  const [selectedEventId, setSelectedEventId] = useState("miami");
  const [eventFilters, setEventFilters] = useState(createDefaultFilters);
  const [savedEventIds, setSavedEventIds] = useState(["miami", "sim-racing"]);
  const [joinedEventIds, setJoinedEventIds] = useState(["miami"]);
  const [ticketSelections, setTicketSelections] = useState(() =>
    buildInitialTicketSelections(baseEvents)
  );
  const [createdEvents, setCreatedEvents] = useState([]);
  const [chatThreads, setChatThreads] = useState(initialChatThreads);
  const [activeChatId, setActiveChatId] = useState("miami");
  const [notificationSettings, setNotificationSettings] = useState({
    Messages: true,
    "Interested events": true,
    "Active status": true,
    "Email notification": false,
  });
  const [calendarSyncSettings, setCalendarSyncSettings] = useState({
    "timetable@herts": true,
    "Google Calendar": false,
    "Microsoft Outlook": false,
    "Apple Calendar": false,
  });
  const [selectedInterests, setSelectedInterests] = useState(["Society", "Gaming", "Social"]);
  const [profileAccordionState, setProfileAccordionState] = useState({
    account: true,
    settings: true,
    help: true,
  });

  const currentRoute = stack[stack.length - 1];
  const currentRouteParams = currentRoute.params || {};
  const allEvents = useMemo(() => [...createdEvents, ...baseEvents], [createdEvents]);

  const enrichedEvents = useMemo(
    () =>
      allEvents.map((event) => {
        const attendeeDelta = joinedEventIds.includes(event.id) ? 1 : 0;
        const selection = ticketSelections[event.id] || {};
        const ticketRows = (event.ticketRows || []).map((row) => ({
          ...row,
          count: selection[row.label] ?? row.count ?? 0,
        }));

        return {
          ...event,
          isSaved: savedEventIds.includes(event.id),
          isJoined: joinedEventIds.includes(event.id),
          attendeeCountValue: (event.attendeeCount || 0) + attendeeDelta,
          attendees: formatAttendeeCount((event.attendeeCount || 0) + attendeeDelta),
          ticketRows,
          ticketTotal: calculateTicketTotal(event.ticketRows || [], selection),
        };
      }),
    [allEvents, joinedEventIds, savedEventIds, ticketSelections]
  );

  const value = useMemo(
    () => ({
      currentRoute,
      currentRouteParams,
      tab,
      chatTab,
      role,
      selectedEventId,
      eventFilters,
      savedEventIds,
      joinedEventIds,
      enrichedEvents,
      activeChatId,
      notificationSettings,
      calendarSyncSettings,
      selectedInterests,
      profileAccordionState,
      setTab,
      setChatTab,
      setRole,
      setSelectedEventId,
      setEventFilters,
      toggleNotificationSetting(label) {
        setNotificationSettings((prev) => ({ ...prev, [label]: !prev[label] }));
      },
      toggleCalendarSync(label) {
        setCalendarSyncSettings((prev) => ({ ...prev, [label]: !prev[label] }));
      },
      toggleInterest(label) {
        setSelectedInterests((prev) =>
          prev.includes(label) ? prev.filter((item) => item !== label) : [...prev, label]
        );
      },
      toggleProfileAccordion(sectionKey) {
        setProfileAccordionState((prev) => ({ ...prev, [sectionKey]: !prev[sectionKey] }));
      },
      openEvent(eventId) {
        setSelectedEventId(eventId);
        setStack((prev) => [...prev, { name: "EventDetail" }]);
      },
      openChat(chatId) {
        setActiveChatId(chatId);
        setStack((prev) => [...prev, { name: "ChatRoom", params: { chatId } }]);
      },
      openHomeSection(sectionTitle) {
        const section = homeSections.find((item) => item.title === sectionTitle);
        setStack((prev) => [
          ...prev,
          { name: "EventsList", params: { sectionTitle, itemIds: section?.itemIds || [] } },
        ]);
      },
      getEventById(eventId) {
        return enrichedEvents.find((event) => event.id === eventId) || enrichedEvents[0];
      },
      getSavedEvents() {
        return getEventsByIds(enrichedEvents, savedEventIds);
      },
      getActiveChatThread(chatIdOverride) {
        const chatId = chatIdOverride || currentRouteParams.chatId || activeChatId;
        return (
          chatThreads[chatId] || {
            id: chatId,
            title: "Chat",
            messages: [],
          }
        );
      },
      toggleSavedEvent(eventId) {
        setSavedEventIds((prev) =>
          prev.includes(eventId) ? prev.filter((id) => id !== eventId) : [...prev, eventId]
        );
      },
      toggleJoinedEvent(eventId) {
        setJoinedEventIds((prev) =>
          prev.includes(eventId) ? prev.filter((id) => id !== eventId) : [...prev, eventId]
        );
      },
      updateTicketQuantity(eventId, label, delta) {
        setTicketSelections((prev) => {
          const currentEventSelection = prev[eventId] || {};
          const nextValue = Math.max(0, (currentEventSelection[label] || 0) + delta);
          return {
            ...prev,
            [eventId]: {
              ...currentEventSelection,
              [label]: nextValue,
            },
          };
        });
      },
      sendChatMessage(chatId, text) {
        const trimmed = text.trim();
        if (!trimmed) {
          return;
        }

        setChatThreads((prev) => {
          const thread = prev[chatId] || { id: chatId, title: "Chat", messages: [] };
          const nextMessage = {
            id: `${chatId}-${thread.messages.length + 1}`,
            author: "You",
            text: trimmed,
            time: new Date().toLocaleTimeString("en-GB", {
              hour: "2-digit",
              minute: "2-digit",
            }),
            type: "outgoing",
          };

          return {
            ...prev,
            [chatId]: {
              ...thread,
              messages: [...thread.messages, nextMessage],
            },
          };
        });
      },
      addEvent(eventInput) {
        const nextId = `created-${Date.now()}`;
        const nextEvent = {
          id: nextId,
          title: eventInput.title,
          access:
            eventInput.type === "ticket"
              ? "Ticket required"
              : eventInput.type === "member"
                ? "Society Member only"
                : "Free to join",
          type: eventInput.type,
          host: role === "staff" ? "HertsConnect Admin" : "HertsConnect",
          date: eventInput.date,
          shortDate: eventInput.shortDate,
          time: eventInput.time,
          group: "Recently added",
          location: `${eventInput.location}, College Lane`,
          locationLabel: "College Lane",
          venue: `${eventInput.location}, CL`,
          heroTone: eventInput.heroTone || "#6D56D6",
          heroLabel: eventInput.title.toUpperCase(),
          cardTone: eventInput.heroTone || "#6D56D6",
          tags: eventInput.tags.length ? eventInput.tags : ["Social"],
          category: eventInput.tags[0] || "Social",
          attendeeCount: 0,
          detail: eventInput.detail,
          attendees: "0 going",
          chatLabel: "Event chat",
          socialGroups: [],
          ticketRows:
            eventInput.type === "ticket"
              ? [{ label: "General ticket", price: "£10.00", count: 0 }]
              : [],
        };

        setCreatedEvents((prev) => [nextEvent, ...prev]);
        setSelectedEventId(nextId);
        setSavedEventIds((prev) => [nextId, ...prev]);
        setChatThreads((prev) => ({
          ...prev,
          [nextId]: {
            id: nextId,
            title: eventInput.title,
            eventId: nextId,
            messages: [
              {
                id: `${nextId}-welcome`,
                author: "HertsConnect",
                text: "Event chat created. Start the conversation.",
                time: "09:00",
                type: "incoming",
              },
            ],
          },
        }));
        setTicketSelections((prev) => ({
          ...prev,
          [nextId]:
            eventInput.type === "ticket"
              ? { "General ticket": 0 }
              : {},
        }));
        setStack((prev) => [...prev.slice(0, -1), { name: "EventDetail" }]);
      },
      navigate(name, params = {}) {
        setStack((prev) => [...prev, { name, params }]);
      },
      replace(name, params = {}) {
        setStack((prev) => [...prev.slice(0, -1), { name, params }]);
      },
      reset(name, params = {}) {
        setStack([{ name, params }]);
      },
      goBack() {
        setStack((prev) => (prev.length > 1 ? prev.slice(0, -1) : prev));
      },
      resetEventFilters() {
        setEventFilters(createDefaultFilters());
      },
    }),
    [
      chatTab,
      currentRoute,
      currentRouteParams,
      enrichedEvents,
      eventFilters,
      joinedEventIds,
      calendarSyncSettings,
      notificationSettings,
      profileAccordionState,
      role,
      savedEventIds,
      selectedInterests,
      selectedEventId,
      stack,
      tab,
      activeChatId,
      chatThreads,
    ]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const context = useContext(AppContext);

  if (!context) {
    throw new Error("useApp must be used inside AppProvider");
  }

  return context;
}
