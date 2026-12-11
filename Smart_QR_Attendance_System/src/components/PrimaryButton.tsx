import React from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Palette } from '@/constants/palette';

type Props = {
  title: string;
  onPress?: () => void;
  icon?: keyof typeof Ionicons.glyphMap;
  variant?: 'solid' | 'outline';
};

export default function PrimaryButton({
  title,
  onPress,
  icon,
  variant = 'solid',
}: Props) {
  const outline = variant === 'outline';

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        outline
          ? styles.outline
          : { backgroundColor: pressed ? Palette.primaryDark : Palette.primary },
        pressed && { transform: [{ scale: 0.97 }] },
      ]}
    >
      {icon && (
        <Ionicons
          name={icon}
          size={20}
          color={outline ? Palette.primary : Palette.navy}
        />
      )}
      <Text style={[styles.text, outline && { color: Palette.primary }]}>
        {title}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 15,
    paddingHorizontal: 28,
    borderRadius: 999,
  },
  outline: {
    borderWidth: 1.5,
    borderColor: Palette.primary,
    backgroundColor: 'transparent',
  },
  text: {
    color: Palette.navy,
    fontSize: 16,
    fontWeight: '800',
    letterSpacing: 0.4,
  },
});