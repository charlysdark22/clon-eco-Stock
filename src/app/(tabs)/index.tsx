import { Text } from '@/src/components/ui/text';
import { Button } from '@/src/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/src/components/ui/card-dashboard';
import { Badge } from '@/src/components/ui/badge';
import { Icon } from '@/src/components/ui/icon';
import { Image } from 'expo-image';
import { TrendingUpIcon, InfoIcon } from 'lucide-react-native';
import { useColorScheme } from 'nativewind';
import * as React from 'react';
import { View, ScrollView, StatusBar, Dimensions } from 'react-native';
import { SafeAreaProvider, useSafeAreaInsets } from 'react-native-safe-area-context';
import { Avatar, AvatarFallback, AvatarImage } from '@/src/components/ui/avatar';
const { width: screenWidth } = Dimensions.get('window');

// Mock data for the chart
const chartData = [
  { month: 'Sep', value: 67, opacity: 0.8 },
  { month: 'Oct', value: 24, opacity: 1.0 },
  { month: 'Nov', value: 83, opacity: 0.3 },
  { month: 'Dec', value: 47, opacity: 0.3 },
  { month: 'Jan', value: 47, opacity: 0.3 },
  { month: 'Feb', value: 47, opacity: 0.3 },
];

// Stats cards
interface StatsCardItem {
  title: string;
  value: string;
  trend: 'up' | null;
  color: 'green' | 'red' | 'gray';
}

// Stats cards data
const statsCards: StatsCardItem[] = [
  { title: 'Ventas Totales', value: '$13,523', trend: 'up', color: 'green' },
  { title: 'Gastos Totales', value: '$4,587', trend: 'up', color: 'red' },
  { title: 'Ventas Hoy', value: '$657', trend: null, color: 'green' },
  { title: 'Gastos Hoy', value: '$876', trend: null, color: 'gray' },
];

const statsCards2: StatsCardItem[] = [
  { title: 'Dinero en Caja', value: '$2,456', trend: null, color: 'gray' },
  { title: 'Inversión Total', value: '$1,20400', trend: null, color: 'gray' },
];

export default function Screen() {
  return (
    <SafeAreaProvider>
      <ScreenContent />
    </SafeAreaProvider>
  );
}

function ScreenContent() {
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
            {/* Stats Grid */}
            <StatsGrid cards={statsCards} />

            {/* Earnings Chart */}
            <EarningsChart />

            {/* Bottom Stats Grid */}
            <StatsGrid cards={statsCards2} />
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
            colorScheme === 'light' && screenWidth < 600 // basic "mobile" detection; adjust threshold if desired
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

function EarningsChart() {
  const maxValue = Math.max(...chartData.map((d) => d.value));
  const chartHeight = screenWidth < 400 ? 110 : 125;

  return (
    <Card className="mb-4">
      <CardContent className="p-3.5">
        {/* Chart Header */}
        <View className="mb-4 flex-row items-start justify-between">
          <View className="flex-1 pr-3">
            <Text variant="muted" className="mb-0.5 text-xs">
              Ganancias netas
            </Text>
            <Text className="mb-1.5 text-xl font-bold" numberOfLines={1}>
              $3.560,00
            </Text>

            <Badge variant="outline" id="default" className="self-start px-1.5 py-0.5">
              <View className="flex-row items-center gap-1">
                <Icon as={TrendingUpIcon} size={12} className="text-green-600" />
                <Text className="text-xs font-bold text-green-600">12%</Text>
              </View>
            </Badge>
          </View>

          <Button variant="outline" size="sm" className="h-7 px-2.5">
            <Text className="text-xs">Rango</Text>
          </Button>
        </View>

        {/* Chart Bars */}
        <View
          className="mb-3 flex-row items-end justify-between gap-0.5"
          style={{ height: chartHeight }}>
          {chartData.map((item, index) => (
            <View key={index} className="flex-1 items-center">
              <View className="mb-1.5 flex-1 justify-end px-0.5">
                <View
                  className="w-full rounded-t bg-orange-500"
                  style={{
                    height: Math.max((item.value / maxValue) * (chartHeight - 32), 15),
                    opacity: item.opacity,
                    minWidth: 16,
                  }}
                />
                <View
                  className="w-full rounded-b bg-orange-500/25"
                  style={{ height: 12, minWidth: 16 }}
                />
              </View>
              <Text className="text-[10px] text-muted-foreground" numberOfLines={1}>
                {item.month}
              </Text>
            </View>
          ))}
        </View>

        {/* Chart Filters */}
        <View className="flex-row items-center gap-1.5">
          <Button variant="outline" size="sm" className="h-6 px-2.5">
            <Text className="text-[11px] font-semibold">Año</Text>
          </Button>
          <Button variant="outline" size="sm" className="h-6 px-2.5">
            <Text className="text-[11px]">Mes</Text>
          </Button>
          <Button variant="outline" size="sm" className="h-6 px-2.5">
            <Text className="text-[11px]">Semana</Text>
          </Button>
        </View>
      </CardContent>
    </Card>
  );
}

interface StatsCardItem {
  title: string;
  value: string;
  trend: 'up' | null;
  color: 'green' | 'red' | 'gray';
}

interface StatsGridProps {
  cards: StatsCardItem[];
}

function StatsGrid({ cards }: StatsGridProps) {
  return (
    <View className="mb-3.5 flex-row flex-wrap gap-2.5">
      {cards.map((card, index) => (
        <Card
          key={index}
          className="flex-1"
          style={{
            minWidth: '47%',
            maxWidth: '48%',
          }}>
          <CardHeader className="flex-row items-start justify-between pb-1.5">
            <CardTitle className="flex-1 text-xs font-normal leading-tight">{card.title}</CardTitle>
            <Icon as={InfoIcon} size={14} className="ml-1 text-muted-foreground" />
          </CardHeader>
          <CardContent className="pt-0">
            <View className="flex-row items-center justify-between">
              <Text className="flex-1 text-xl font-bold" numberOfLines={1}>
                {card.value}
              </Text>
              {card.trend && (
                <Icon
                  as={TrendingUpIcon}
                  size={16}
                  className={`ml-1.5 ${card.color === 'green' ? 'text-green-600' : 'text-red-500'}`}
                />
              )}
            </View>
          </CardContent>
        </Card>
      ))}
    </View>
  );
}
