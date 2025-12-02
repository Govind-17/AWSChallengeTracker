import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import ResourcesScreen from "@/screens/ResourcesScreen";
import { useTheme } from "@/hooks/useTheme";
import { getCommonScreenOptions } from "@/navigation/screenOptions";

export type ResourcesStackParamList = {
  Resources: undefined;
};

const Stack = createNativeStackNavigator<ResourcesStackParamList>();

export default function ResourcesStackNavigator() {
  const { theme, isDark } = useTheme();

  return (
    <Stack.Navigator screenOptions={getCommonScreenOptions({ theme, isDark })}>
      <Stack.Screen
        name="Resources"
        component={ResourcesScreen}
        options={{
          title: "Resources",
        }}
      />
    </Stack.Navigator>
  );
}
