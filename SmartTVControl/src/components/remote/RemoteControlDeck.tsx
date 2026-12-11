import {
  ArrowLeft,
  ChevronDown,
  ChevronUp,
  Home,
  List,
  Menu,
  Play,
  Settings,
  SkipBack,
  SkipForward,
  Volume1,
  Volume2,
  VolumeX,
} from 'lucide-react-native';
import { StyleSheet, View } from 'react-native';

import { RemoraColors, Spacing } from '@/constants/theme';
import { BrightnessCard } from './BrightnessCard';
import { ButtonGroupCard } from './ButtonGroupCard';

export interface RemoteControlDeckProps {
  tvBrightness: number;
  phoneBrightness: number;
  onKeyPress?: (id: string) => void;
}

export function RemoteControlDeck({
  tvBrightness,
  phoneBrightness,
  onKeyPress,
}: RemoteControlDeckProps) {
  return (
    <View style={styles.stack}>
      <ButtonGroupCard
        title="BASIC"
        onKeyPress={onKeyPress}
        items={[
          {
            id: 'home',
            label: 'Home',
            icon: <Home size={18} color={RemoraColors.textPrimary} />,
          },
          {
            id: 'back',
            label: 'Back',
            icon: <ArrowLeft size={18} color={RemoraColors.textPrimary} />,
          },
          {
            id: 'menu',
            label: 'Menu',
            icon: <Menu size={18} color={RemoraColors.textPrimary} />,
          },
          {
            id: 'settings',
            label: 'Settings',
            icon: <Settings size={18} color={RemoraColors.textPrimary} />,
          },
        ]}
      />

      <ButtonGroupCard
        title="AUDIO"
        onKeyPress={onKeyPress}
        items={[
          {
            id: 'vol_down',
            label: 'Vol -',
            icon: <Volume1 size={18} color={RemoraColors.textPrimary} />,
          },
          {
            id: 'mute',
            label: 'Mute',
            highlighted: true,
            icon: <VolumeX size={18} color={RemoraColors.accent} />,
          },
          {
            id: 'vol_up',
            label: 'Vol +',
            icon: <Volume2 size={18} color={RemoraColors.textPrimary} />,
          },
        ]}
      />

      <ButtonGroupCard
        title="CHANNELS"
        onKeyPress={onKeyPress}
        items={[
          {
            id: 'ch_down',
            label: 'Ch -',
            icon: <ChevronDown size={18} color={RemoraColors.textPrimary} />,
          },
          {
            id: 'ch_list',
            label: 'List',
            icon: <List size={18} color={RemoraColors.textPrimary} />,
          },
          {
            id: 'ch_up',
            label: 'Ch +',
            icon: <ChevronUp size={18} color={RemoraColors.textPrimary} />,
          },
        ]}
      />

      <ButtonGroupCard
        title="PLAYBACK"
        onKeyPress={onKeyPress}
        items={[
          {
            id: 'prev',
            label: 'Prev',
            icon: <SkipBack size={18} color={RemoraColors.textPrimary} />,
          },
          {
            id: 'play',
            label: 'Play',
            highlighted: true,
            icon: <Play size={18} color={RemoraColors.accent} />,
          },
          {
            id: 'next',
            label: 'Next',
            icon: <SkipForward size={18} color={RemoraColors.textPrimary} />,
          },
        ]}
      />

      <BrightnessCard
        tvBrightness={tvBrightness}
        phoneBrightness={phoneBrightness}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  stack: {
    gap: Spacing.three,
  },
});
