import { Text } from '@/src/components/ui/text';
import { Card, CardContent, CardHeader, CardTitle } from '@/src/components/ui/card-dashboard';
import { useColorScheme } from 'nativewind';
import * as React from 'react';
import { View, ScrollView, StatusBar, Dimensions } from 'react-native';
import { SafeAreaProvider, useSafeAreaInsets } from 'react-native-safe-area-context';
import { Avatar, AvatarFallback, AvatarImage } from '@/src/components/ui/avatar';
import { Image } from 'expo-image';

const { width: screenWidth } = Dimensions.get('window');

export default function UsuariosScreen() {
  return (
    <SafeAreaProvider>
      <UsuariosScreenContent />
    </SafeAreaProvider>
  );
}

function UsuariosScreenContent() {
  const insets = useSafeAreaInsets();
  const { colorScheme } = useColorScheme();

  return (
    <>
      <StatusBar
        barStyle={colorScheme === 'dark' ? 'light-content' : 'dark-content'}
        backgroundColor={colorScheme === 'dark' ? '#1a1410' : '#fef3e2'}
      />
      <View className="flex-1" style={{ paddingTop: insets.top }}>
        <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
          {/* Header Section */}
          <Header />

          {/* Main Content */}
          <View className="px-5 pb-4">
            <Card className="mb-4">
              <CardHeader>
                <CardTitle>Usuarios</CardTitle>
              </CardHeader>
              <CardContent>
                <Text className="text-muted-foreground">
                  Aquí irá el contenido de la pantalla de usuarios.
                </Text>
              </CardContent>
            </Card>
          </View>
        </ScrollView>
      </View>
    </>
  );
}

function Header() {
  const { colorScheme } = useColorScheme();
  return (
    <View className="flex-row items-center justify-between px-6">
      <View className="flex-1 flex-row items-center">
        <Image
          source={
            colorScheme === 'light' && screenWidth < 600
              ? require('@/assets/images/horizontal-light.png')
              : require('@/assets/images/horizontal.png')
          }
          style={{ width: '70%', height: 100 }}
          contentFit="contain"
        />
      </View>

      <Avatar alt="Reymi López" className="size-14 border border-border">
        <AvatarImage source={require('@/assets/images/morty.png')} />
        <AvatarFallback className="bg-muted">
          <Text className="text-base font-semibold text-foreground">RL</Text>
        </AvatarFallback>
      </Avatar>
    </View>
  );
}
