import React, { useState } from "react";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";

import AdminLayout, { AdminScreenName } from "./AdminLayout";
import AdminDashboardScreen from "./AdminDashboardScreen";
import AdminUsersScreen from "./AdminUsersScreen";
import AdminUserDetailScreen from "./AdminUserDetailScreen";
import AdminPractitionersScreen from "./AdminPractitionersScreen";
import AdminAddPractitionerScreen from "./AdminAddPractitionerScreen";
import AdminStoreScreen from "./AdminStoreScreen";
import AdminCommunityScreen from "./AdminCommunityScreen";
import AdminResourcesScreen from "./AdminResourcesScreen";
import AdminSettingsScreen from "./AdminSettingsScreen";

type SubScreen =
  | { type: "main" }
  | { type: "userDetail"; userId: string }
  | { type: "addPractitioner" };

export default function AdminScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<any>>();
  const [activeScreen, setActiveScreen] = useState<AdminScreenName>("Dashboard");
  const [subScreen, setSubScreen] = useState<SubScreen>({ type: "main" });

  const handleNavigate = (screen: AdminScreenName) => {
    setActiveScreen(screen);
    setSubScreen({ type: "main" });
  };

  const handleBack = () => {
    navigation.reset({ index: 0, routes: [{ name: "Login" }] });
  };

  const renderContent = () => {
    if (subScreen.type === "userDetail") {
      return (
        <AdminUserDetailScreen
          userId={subScreen.userId}
          onBack={() => setSubScreen({ type: "main" })}
        />
      );
    }

    if (subScreen.type === "addPractitioner") {
      return (
        <AdminAddPractitionerScreen
          onBack={() => setSubScreen({ type: "main" })}
        />
      );
    }

    switch (activeScreen) {
      case "Dashboard":
        return (
          <AdminDashboardScreen
            onNavigate={handleNavigate}
            onAddPractitioner={() => setSubScreen({ type: "addPractitioner" })}
          />
        );
      case "Users":
        return (
          <AdminUsersScreen
            onViewUser={(userId) => setSubScreen({ type: "userDetail", userId })}
          />
        );
      case "Practitioners":
        return (
          <AdminPractitionersScreen
            onAddPractitioner={() => setSubScreen({ type: "addPractitioner" })}
          />
        );
      case "Store":
        return <AdminStoreScreen />;
      case "Community":
        return <AdminCommunityScreen />;
      case "Resources":
        return <AdminResourcesScreen />;
      case "Settings":
        return <AdminSettingsScreen />;
      default:
        return <AdminDashboardScreen />;
    }
  };

  return (
    <AdminLayout
      activeScreen={activeScreen}
      onNavigate={handleNavigate}
      onBack={handleBack}
    >
      {renderContent()}
    </AdminLayout>
  );
}
