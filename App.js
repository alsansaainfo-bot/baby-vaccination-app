import React, { useEffect, useRef, useState } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import * as Notifications from "expo-notifications";
import * as Device from "expo-device";

import HomeScreen from "./src/screens/HomeScreen";
import AddBabyScreen from "./src/screens/AddBabyScreen";
import BabyDetailsPage from "./src/screens/BabyDetailsPage";      // <-- renamed
import VaccineStatusPage from "./src/screens/VaccineStatusPage";  // <-- renamed




// Handle foreground notifications
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: false,
    shouldSetBadge: false,
  }),
});

const Stack = createStackNavigator();

export default function App() {
  // ... notification code ...

  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{ title: "Baby Profiles" }}
        />
        <Stack.Screen
          name="AddBaby"
          component={AddBabyScreen}
          options={{ title: "Add Baby" }}
        />
        <Stack.Screen
          name="BabyDetails"
          component={BabyDetailsPage}
          options={{ title: "Baby Details" }}
        />
        <Stack.Screen
          name="VaccineStatus"
          component={VaccineStatusPage}
          options={{ title: "Vaccine Status" }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}


