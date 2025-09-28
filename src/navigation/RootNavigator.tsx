import { Platform, TouchableOpacity } from "react-native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import {
  createDrawerNavigator,
  DrawerContentScrollView,
  DrawerItem,
} from "@react-navigation/drawer";
import { DrawerActions, EventArg, useNavigationState } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";
// ------------------- Param List Types -------------------
export type RootStackParamList = {
  AppDrawer: undefined;
  ListingDetail: { id: string };
  Category: { id: string; name: string };
};

export type TabParamList = {
  Menu: undefined;
  Search: undefined;
  Home: undefined;
  Favorites: undefined;
  User: undefined;
};

export type DrawerParamList = {
  MainTabs: undefined;
};

import HomeScreen from "@/screens/HomeScreen";
import SearchScreen from "@/screens/SearchScreen";
import ListingDetailsScreen from "@/screens/ListingDetailsScreen";
import CategoryScreen from "@/screens/CategoryScreen";
import FavoritesScreen from "@/screens/FavoritesScreen";
import LoginScreen from "@/screens/LoginScreen";
import UserProfileScreen from "@/screens/UserProfileScreen";

import { useTheme } from "@/theme/useTheme";
import { useAuth } from "@/context/AuthContext";
import RegisterScreen from "@/screens/RegisterScreen";



const Stack = createNativeStackNavigator<RootStackParamList>() as any;
const Tab = createBottomTabNavigator<TabParamList>() as any;
const Drawer = createDrawerNavigator<DrawerParamList>() as any;

// ---------------- Center Floating Home Button ----------------
function CenterFab(props: any & { routeName: string }) {
  const { onPress, accessibilityRole, accessibilityState, routeName } = props;
  const navState = useNavigationState((s) => s);
  const activeRouteName = navState?.routes?.[navState.index]?.name;
  const focused = activeRouteName === routeName;
  const { theme } = useTheme();

  return (
    <TouchableOpacity
      onPress={onPress}
      accessibilityRole={accessibilityRole}
      accessibilityState={accessibilityState}
      activeOpacity={0.9}
      style={{
        justifyContent: "center",
        alignItems: "center",
        width: 72,
        height: 72,
        borderRadius: 999,
        backgroundColor: focused
          ? theme.colors.primary
          : theme.colors.buttonPrimaryBg,
        position: "absolute",
        top: -24,
        alignSelf: "center",
        borderWidth: 6,
        borderColor: theme.colors.surface,
      }}
    >
      <Ionicons
        name="home"
        size={28}
        color={focused ? theme.colors.buttonPrimaryText : theme.colors.surface}
      />
    </TouchableOpacity>
  );
}

// ---------------- Tabs ----------------
function MainTabs() {
  const { theme } = useTheme();
  const { isLoggedIn } = useAuth();



  const shadow = Platform.select({
    ios: {
      shadowColor: "#000",
      shadowOpacity: 0.08,
      shadowRadius: 12,
      shadowOffset: { width: 0, height: 4 },
    },
    android: { elevation: 8 },
  });

  return (
    <Tab.Navigator
      initialRouteName="Home"
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarShowLabel: false,
        tabBarActiveTintColor: theme.colors.primary,
        tabBarInactiveTintColor: theme.colors.light.inactive,
        tabBarStyle: {
          position: "absolute",
          left: 16,
          right: 16,
          bottom: 16,
          height: 64,
          borderRadius: 20,
          backgroundColor: theme.colors.surface,
          borderTopWidth: 0,
          borderWidth: 1,
          borderColor: theme.colors.border,
          paddingHorizontal: 16,
          ...shadow,
        },
        tabBarIcon: ({ color }) => {
          const map: Record<string, keyof typeof Ionicons.glyphMap> = {
            Menu: "menu",
            Home: "home",
            Search: "search",
            Favorites: "heart",
            User: "person",
          };
          return <Ionicons name={map[route.name]} size={24} color={color} />;
        },
      })}
    >
      <Tab.Screen
        name="Menu"
        component={SearchScreen}
        listeners={({ navigation }) => ({
          tabPress: (e: EventArg<"tabPress", true, undefined>) => {
            e.preventDefault(); 
            navigation.getParent()?.dispatch(DrawerActions.openDrawer());
          },
        })}
      />
      <Tab.Screen name="Search" component={SearchScreen} />
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          tabBarButton: (p) => <CenterFab {...p} routeName="Home" />,
          tabBarIcon: () => null,
        }}
      />
      <Tab.Screen name="Favorites" component={isLoggedIn ? FavoritesScreen : LoginScreen} />
      <Tab.Screen
        name="User"
        component={isLoggedIn ? UserProfileScreen : LoginScreen}
      />
    </Tab.Navigator>
  );
}

// ---------------- Drawer ----------------
function AppDrawer() {
  const { theme } = useTheme();

  return (
    <Drawer.Navigator
      screenOptions={{
        headerShown: false,
        drawerStyle: { backgroundColor: theme.colors.surface },
      }}
      drawerContent={(props) => {
        const getActiveRouteName = (state: any): string => {
          const route = state.routes[state.index];
          if (route.state) return getActiveRouteName(route.state);
          return route.name;
        };

        const activeName = getActiveRouteName(props.navigation.getState());
        const colorFor = (name: string) =>
          activeName === name
            ? theme.colors.primary
            : theme.colors.light.inactive;

        return (
          <DrawerContentScrollView {...props}>
            <DrawerItem
              label="Home"
              labelStyle={{ color: colorFor("Home") }}
              icon={({ size }) => (
                <Ionicons name="home" size={size} color={colorFor("Home")} />
              )}
              onPress={() =>
                props.navigation.navigate("MainTabs", { screen: "Home" })
              }
            />
            <DrawerItem
              label="Search"
              labelStyle={{ color: colorFor("Search") }}
              icon={({ size }) => (
                <Ionicons
                  name="search"
                  size={size}
                  color={colorFor("Search")}
                />
              )}
              onPress={() =>
                props.navigation.navigate("MainTabs", { screen: "Search" })
              }
            />
            <DrawerItem
              label="Favorites"
              labelStyle={{ color: colorFor("Favorites") }}
              icon={({ size }) => (
                <Ionicons
                  name="heart"
                  size={size}
                  color={colorFor("Favorites")}
                />
              )}
              onPress={() =>
                props.navigation.navigate("MainTabs", {
                  screen: "Favorites",
                })
              }
            />
            <DrawerItem
              label="Profile"
              labelStyle={{ color: colorFor("User") }}
              icon={({ size }) => (
                <Ionicons
                  name="person"
                  size={size}
                  color={colorFor("User")}
                />
              )}
              onPress={() =>
                props.navigation.navigate("MainTabs", {
                  screen: "User",
                })
              }
            />
          </DrawerContentScrollView>
        );
      }}
    >
      <Drawer.Screen
        name="MainTabs"
        component={MainTabs}
        options={{ title: "Home" }}
      />
    </Drawer.Navigator>
  );
}

// ---------------- Root Stack ----------------
export default function RootNavigator() {
  const { theme } = useTheme();

  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: theme.colors.bg },
        headerTintColor: theme.colors.text,
        contentStyle: { backgroundColor: theme.colors.surface },
      }}
    >
      <Stack.Screen
        name="AppDrawer"
        component={AppDrawer}
        options={{ headerShown: false, title: "" }}
      />
      <Stack.Screen
        name="ListingDetail"
        component={ListingDetailsScreen}
        options={{ title: "Details" }}
      />
      <Stack.Screen
        name="Category"
        component={CategoryScreen}
        options={({ route }) => ({
          title: (route.params as any)?.name || "Category",
        })}
      />
      <Stack.Screen
        name="Register"
        component={RegisterScreen}
        options={({ route }) => ({
          title: (route.params as any)?.name || "Register",
        })}
      />
    </Stack.Navigator>
  );
}
