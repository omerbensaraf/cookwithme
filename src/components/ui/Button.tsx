import React from 'react';
import {
  TouchableOpacity,
  Text,
  ActivityIndicator,
  ViewStyle,
  TextStyle,
  View,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import * as Haptics from 'expo-haptics';
import { Colors, Radius, Typography } from '../../constants/theme';

interface ButtonProps {
  label: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
  disabled?: boolean;
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
  fullWidth?: boolean;
  style?: ViewStyle;
}

export const Button: React.FC<ButtonProps> = ({
  label,
  onPress,
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  icon,
  iconPosition = 'left',
  fullWidth = true,
  style,
}) => {
  const handlePress = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    onPress();
  };

  const heights: Record<string, number> = { sm: 40, md: 52, lg: 60 };
  const textSizes: Record<string, TextStyle> = {
    sm: { ...Typography.label.lg },
    md: { ...Typography.heading.md },
    lg: { ...Typography.heading.lg },
  };

  const height = heights[size];
  const textStyle = textSizes[size];

  const containerStyle: ViewStyle = {
    height,
    borderRadius: Radius.lg,
    overflow: 'hidden',
    alignSelf: fullWidth ? 'stretch' : 'flex-start',
    opacity: disabled ? 0.5 : 1,
    ...(style as ViewStyle),
  };

  const innerStyle: ViewStyle = {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingHorizontal: size === 'sm' ? 16 : 24,
  };

  if (variant === 'primary') {
    return (
      <TouchableOpacity
        onPress={handlePress}
        disabled={disabled || loading}
        activeOpacity={0.85}
        style={containerStyle}
      >
        <LinearGradient
          colors={[Colors.saffron, Colors.turmeric]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={innerStyle}
        >
          {loading ? (
            <ActivityIndicator color="#0d0b08" size="small" />
          ) : (
            <>
              {icon && iconPosition === 'left' && icon}
              <Text style={[textStyle, { color: '#0d0b08' }]}>{label}</Text>
              {icon && iconPosition === 'right' && icon}
            </>
          )}
        </LinearGradient>
      </TouchableOpacity>
    );
  }

  const bgColors: Record<string, string> = {
    secondary: Colors.surface,
    ghost: 'transparent',
    danger: Colors.chili,
    outline: 'transparent',
  };

  const textColors: Record<string, string> = {
    secondary: Colors.text,
    ghost: Colors.saffron,
    danger: '#fff',
    outline: Colors.saffron,
  };

  return (
    <TouchableOpacity
      onPress={handlePress}
      disabled={disabled || loading}
      activeOpacity={0.75}
      style={[
        containerStyle,
        {
          backgroundColor: bgColors[variant],
          borderWidth: variant === 'outline' ? 1.5 : 0,
          borderColor: Colors.saffron,
        },
      ]}
    >
      <View style={innerStyle}>
        {loading ? (
          <ActivityIndicator color={textColors[variant]} size="small" />
        ) : (
          <>
            {icon && iconPosition === 'left' && icon}
            <Text style={[textStyle, { color: textColors[variant] }]}>{label}</Text>
            {icon && iconPosition === 'right' && icon}
          </>
        )}
      </View>
    </TouchableOpacity>
  );
};
