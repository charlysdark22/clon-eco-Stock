import { Text, TextClassContext } from '@/src/components/ui/text';
import { cn } from '@/src/lib/utils';
import { View, type ViewProps } from 'react-native';

function CardNav({ className, ...props }: ViewProps & React.RefAttributes<View>) {
  return (
    <TextClassContext.Provider value="text-card-foreground">
      <View
        className={cn(
          'flex flex-col rounded-3xl border border-border bg-card py-2.5 shadow-xl shadow-black/30',
          className
        )}
        {...props}
      />
    </TextClassContext.Provider>
  );
}

function CardNavHeader({ className, ...props }: ViewProps & React.RefAttributes<View>) {
  return <View className={cn('flex flex-col gap-1.5 px-6', className)} {...props} />;
}

function CardNavTitle({
  className,
  ...props
}: React.ComponentProps<typeof Text> & React.RefAttributes<Text>) {
  return (
    <Text
      role="heading"
      aria-level={3}
      className={cn('font-semibold leading-none', className)}
      {...props}
    />
  );
}

function CardNavDescription({
  className,
  ...props
}: React.ComponentProps<typeof Text> & React.RefAttributes<Text>) {
  return <Text className={cn('text-sm text-muted-foreground', className)} {...props} />;
}

function CardNavContent({ className, ...props }: ViewProps & React.RefAttributes<View>) {
  return <View className={cn('px-1', className)} {...props} />;
}

function CardNavFooter({ className, ...props }: ViewProps & React.RefAttributes<View>) {
  return <View className={cn('flex flex-row items-center px-6', className)} {...props} />;
}

export { CardNav, CardNavContent, CardNavDescription, CardNavFooter, CardNavHeader, CardNavTitle };
