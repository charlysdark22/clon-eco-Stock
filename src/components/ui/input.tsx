import { cn } from '../../lib/utils';
import { Platform, TextInput, type TextInputProps } from 'react-native';
 
function Input({
  className="  ",
  ...props
}: TextInputProps & React.RefAttributes<TextInput>) {
  return (
  
    <TextInput
      className={cn(
        '  w-[327px] h-[60px] br-[8px] bw-[1p]  angle: 0 deg opacity: 1 t-[2px] border: 1px  solid rgba(239, 239, 239, 1)w-full h-12 px-4 border-2 rounded-lg bg-gray-600 text-gray-800 text-base isFocused ? border-blue-500 border-gray-300  ',
        props.editable === false &&
          cn(
            'opacity-50',
            Platform.select({ web: 'disabled:pointer-events-none disabled:cursor-not-allowed' })  
          ),
        Platform.select({
          web: cn(
            '', 
            'focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]',
            'aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive'
          ),
          native: 'placeholder:text-muted-foreground/50',
        }),
        className
      )}
      {...props}
    />
    
  );
}
 
export { Input };