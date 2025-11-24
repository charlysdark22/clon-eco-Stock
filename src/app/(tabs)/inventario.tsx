import { Text } from '@/src/components/ui/text';
import { Card, CardContent, CardHeader, CardTitle } from '@/src/components/ui/card-dashboard';
import { useColorScheme } from 'nativewind';
import * as React from 'react';
import { View, ScrollView, StatusBar, Dimensions } from 'react-native';
import { SafeAreaProvider, useSafeAreaInsets } from 'react-native-safe-area-context';
import { Avatar, AvatarFallback, AvatarImage } from '@/src/components/ui/avatar';
import { Image } from 'expo-image';
import { Button } from '@/src/components/ui/button';
import {Form} from '@src/components/ui/Form';


const { width: screenWidth } = Dimensions.get('window');



export default function UsuariosScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  return (
    <SafeAreaProvider>
      <UsuariosScreenContent />
    </SafeAreaProvider>
  );
}

function UsuariosScreenContent() {
  const insets = useSafeAreaInsets();
  const { colorScheme } = useColorScheme();
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');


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
                <CardTitle>Inventario</CardTitle>
              </CardHeader>
              <CardContent>
                <Text className="text-muted-foreground">
                  Aquí irá el contenido de la pantalla de inventario.
                </Text>
                <Button className='rounded-full w-[327px] h-[62px] t-[188px] r-[50px] m-{2} m-{2} ml-auto mr-auto opacity-[99 100]'>
              <Text>Siguiente</Text>
            
            </Button>
              </CardContent>
            </Card>
          </View> 

          <View className="px-5 pb-4">
            <Button className='rounded-full w-[327px] h-[62px] md-[2px] mi-[2px] ml-auto mr-auto'>
              <Text>Siguiente</Text>
            </Button>           
          </View>
          <View className="flex-1 justify-center items-center bg-gray-900">
      <FormField
        label="Email / Usuario"
        value={email}
        onChangeText={setEmail}
        placeholder="correo@gmail.com"
        keyboardType="email-address" // Propiedad nativa para el teclado
      />

      <FormField
        label="Contraseña"
        value={password}
        onChangeText={setPassword}
        placeholder="Tu contraseña"
        secureTextEntry={true} // Oculta el texto
      />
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
