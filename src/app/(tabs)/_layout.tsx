import { Tabs, usePathname, useRouter, useSegments } from 'expo-router';
import { View, Pressable } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useColorScheme } from 'nativewind';
import { Text } from '@/src/components/ui/text';
import { CardNav, CardNavContent } from '@/src/components/ui/card-nav';
import { Monicon } from '@monicon/native';

// Navigation items configuration
const navItems = [
  {
    id: 'inicio',
    route: '/(tabs)',
    screenName: 'index', // Screen name for comparison
    label: 'Inicio',
    iconName: 'duo-icons:dashboard',
  },
  {
    id: 'usuarios',
    route: '/(tabs)/usuarios',
    screenName: 'usuarios',
    label: 'Usuarios',
    iconName: 'solar:users-group-rounded-bold-duotone',
  },
  {
    id: 'inventario',
    route: '/(tabs)/inventario',
    screenName: 'inventario',
    label: 'Inventario',
    iconName: 'solar:clipboard-check-bold-duotone',
  },
  {
    id: 'locales',
    route: '/(tabs)/locales',
    screenName: 'locales',
    label: 'Locales',
    iconName: 'solar:shop-bold-duotone',
  },
  {
    id: 'balance',
    route: '/(tabs)/balance',
    screenName: 'balance',
    label: 'Balance',
    iconName: 'solar:document-bold-duotone',
  },
];

function CustomTabBar() {
  const insets = useSafeAreaInsets();
  const { colorScheme } = useColorScheme();
  const pathname = usePathname();
  const segments = useSegments();
  const router = useRouter();

  // Get current screen name from segments
  // segments will be ['(tabs)', 'index'] or ['(tabs)', 'usuarios'], etc.
  // Default to 'index' if segments are empty or pathname indicates home route
  const lastSegment = segments[segments.length - 1];
  const isHomeRoute =
    !lastSegment ||
    pathname === '/(tabs)' ||
    pathname === '/(tabs)/' ||
    pathname === '/(tabs)/index' ||
    pathname === '/';
  const currentScreen = isHomeRoute ? 'index' : lastSegment || 'index';

  return (
    <CardNav
      className="mx-4 rounded-3xl"
      style={{
        marginBottom: Math.max(insets.bottom, 12),
        elevation: 10,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: -5 },
        shadowOpacity: 0.35,
        shadowRadius: 10,
      }}>
      <CardNavContent className="py-1.5">
        <View className="flex-row items-center justify-between px-1">
          {navItems.map((item) => {
            // Compare current screen name with item screen name
            const isActive = currentScreen === item.screenName;

            return (
              <Pressable
                key={item.id}
                className="flex-1 items-center py-1 active:opacity-70"
                onPress={() => router.push(item.route as any)}>
                <Monicon
                  name={item.iconName as any}
                  color={isActive ? '#FE8701' : 'gray'}
                  size={40}
                />
                <Text
                  variant="navDashboard"
                  className={
                    isActive
                      ? 'text-primary'
                      : colorScheme === 'light'
                        ? 'text-black'
                        : 'text-gray-400'
                  }
                  numberOfLines={1}>
                  {item.label}
                </Text>
              </Pressable>
            );
          })}
        </View>
      </CardNavContent>
    </CardNav>
  );
}

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: { display: 'none' }, // Hide default tab bar
        sceneStyle: { backgroundColor: 'transparent' }, // Allow parent gradient to show through
      }}
      tabBar={() => <CustomTabBar />}>
      <Tabs.Screen name="index" options={{ title: 'Inicio' }} />
      <Tabs.Screen name="usuarios" options={{ title: 'Usuarios' }} />
      <Tabs.Screen name="inventario" options={{ title: 'Inventario' }} />
      <Tabs.Screen name="locales" options={{ title: 'Locales' }} />
      <Tabs.Screen name="balance" options={{ title: 'Balance' }} />
    </Tabs>
  );
}
