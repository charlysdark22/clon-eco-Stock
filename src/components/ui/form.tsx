import React from 'react';
import { View, TextInput, Text, TextInputProps } from 'react-native';

// Definimos las props que nuestro componente personalizado aceptará
interface FormFieldProps extends TextInputProps {
  label: string;
}

export function FormField({ label, ...props }: FormFieldProps) {
  return (
    // 1. Contenedor con estilos base de Figma
    <View className="relative w-[327px] h-[60px] rounded-[8px] border border-white/20 mb-6">
      
      {/* 2. El Input que ocupa todo el espacio y deja margen arriba */}
      <TextInput
        className="w-full h-full px-4 pt-7 text-white"
        placeholderTextColor="rgba(255, 255, 255, 0.5)" // Color para el placeholder
        style={{
          fontFamily: 'Inter',
          fontSize: 16,
          letterSpacing: '2%',
        }}
        // Pasamos todas las demás props (value, onChangeText, etc.) al TextInput
        {...props} 
      />
      
      {/* 3. La Etiqueta superpuesta */}
      <View className="absolute left-4 top-2">
        <Text
          className="text-white/70"
          style={{
            fontFamily: 'Inter',
            fontSize: 12,
          }}
        >
          {label}
        </Text>
      </View>
    </View>
  );
}