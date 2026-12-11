import { Text, type TextProps } from 'react-native';

import { RemoraColors, Typography } from '@/constants/theme';

export type AppTextVariant = keyof typeof Typography;
export type AppTextTone = 'primary' | 'secondary' | 'accent' | 'danger' | 'success' | 'onAccent';

export interface AppTextProps extends TextProps {
  variant?: AppTextVariant;
  tone?: AppTextTone;
}

const TONE_COLOR_MAP: Record<AppTextTone, string> = {
  primary: RemoraColors.textPrimary,
  secondary: RemoraColors.textSecondary,
  accent: RemoraColors.accent,
  danger: RemoraColors.danger,
  success: RemoraColors.success,
  onAccent: RemoraColors.accentText,
};

export function AppText({
  variant = 'body',
  tone = 'primary',
  style,
  ...props
}: AppTextProps) {
  return (
    <Text
      style={[
        Typography[variant],
        { color: TONE_COLOR_MAP[tone] },
        style,
      ]}
      {...props}
    />
  );
}
