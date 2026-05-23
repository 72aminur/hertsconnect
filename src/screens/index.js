import React from "react";
import { useApp } from "../contexts/AppContext";
import LandingScreen from "./LandingScreen";
import HomeScreen from "./HomeScreen";
import EventsScreen from "./EventsScreen";
import EventDetailScreen from "./EventDetailScreen";
import FilterScreen from "./FilterScreen";
import SocietiesScreen from "./SocietiesScreen";
import SocietyDetailScreen from "./SocietyDetailScreen";
import ChatsScreen from "./ChatsScreen";
import ChatRoomScreen from "./ChatRoomScreen";
import CreateSocialGroupScreen from "./CreateSocialGroupScreen";
import ProfileScreen from "./ProfileScreen";
import PersonalDataScreen from "./PersonalDataScreen";
import SavedScreen from "./SavedScreen";
import NotificationsScreen from "./NotificationsScreen";
import PaymentMethodScreen from "./PaymentMethodScreen";
import AddEventScreen from "./AddEventScreen";

function MainTabsRouter() {
  const { tab, role } = useApp();

  if (tab === "Society") {
    return <SocietiesScreen />;
  }

  if (tab === "Chats") {
    return <ChatsScreen />;
  }

  if (tab === "UserProfile") {
    return <ProfileScreen />;
  }

  return role === "student" ? <HomeScreen /> : <EventsScreen myEvents={false} />;
}

export default function AppShell() {
  const { currentRoute } = useApp();

  switch (currentRoute.name) {
    case "Landing":
      return <LandingScreen />;
    case "MainTabs":
      return <MainTabsRouter />;
    case "Filter":
      return <FilterScreen />;
    case "EventDetail":
      return <EventDetailScreen />;
    case "SocietyDetail":
      return <SocietyDetailScreen />;
    case "ChatRoom":
      return <ChatRoomScreen />;
    case "CreateSocialGroup":
      return <CreateSocialGroupScreen />;
    case "PersonalData":
      return <PersonalDataScreen />;
    case "Saved":
      return <SavedScreen />;
    case "Notifications":
      return <NotificationsScreen />;
    case "PaymentMethod":
      return <PaymentMethodScreen />;
    case "AddEvent":
      return <AddEventScreen />;
    case "EventsList":
      return <EventsScreen />;
    case "MyEvents":
      return <EventsScreen myEvents />;
    default:
      return <LandingScreen />;
  }
}
