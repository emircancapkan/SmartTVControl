import { Pressable, StyleSheet, TextInput, View } from 'react-native';

import { AppText, PrimaryButton, SurfaceCard } from '@/components/ui';
import { PLATFORM_SHORT_LABEL_MAP, ROOM_OPTIONS } from '@/constants/platforms';
import { Radius, RemoraColors, Spacing } from '@/constants/theme';
import type { DiscoveredTVPreview } from '@/types';

export interface NameTvStepViewProps {
  device: DiscoveredTVPreview;
  tvName: string;
  selectedRoom: string;
  isSaving: boolean;
  onChangeTvName: (value: string) => void;
  onSelectRoom: (room: string) => void;
  onFinish: () => void;
}

export function NameTvStepView({
  device,
  tvName,
  selectedRoom,
  isSaving,
  onChangeTvName,
  onSelectRoom,
  onFinish,
}: NameTvStepViewProps) {
  const connectionText = device.connectionType === 'ir' ? 'IR Blaster' : 'Wi-Fi';
  const summaryText = `${device.brand} · ${PLATFORM_SHORT_LABEL_MAP[device.platform]} · ${connectionText}`;
  const canSave = tvName.trim().length > 0 && !isSaving;

  return (
    <View style={styles.container}>
      <View style={styles.headerCopy}>
        <AppText variant="title">Name your TV</AppText>
        <AppText variant="body" tone="secondary">
          This is how the TV appears in My TVs.
        </AppText>
      </View>

      <SurfaceCard variant="surface" padding="three" style={styles.summaryPill}>
        <AppText variant="caption" tone="secondary">
          {summaryText}
        </AppText>
      </SurfaceCard>

      <View style={styles.fieldGroup}>
        <AppText variant="caption" tone="secondary">
          TV name
        </AppText>
        <TextInput
          value={tvName}
          onChangeText={onChangeTvName}
          placeholder="Living Room TV"
          placeholderTextColor={RemoraColors.textSecondary}
          selectionColor={RemoraColors.accent}
          style={styles.input}
          returnKeyType="done"
          autoCorrect={false}
        />
      </View>

      <View style={styles.fieldGroup}>
        <AppText variant="caption" tone="secondary">
          Room
        </AppText>
        <View style={styles.chipsWrap}>
          {ROOM_OPTIONS.map((room) => {
            const isSelected = selectedRoom === room;
            return (
              <Pressable
                key={room}
                onPress={() => onSelectRoom(room)}
                style={({ pressed }) => [
                  styles.chip,
                  isSelected && styles.chipSelected,
                  pressed && styles.pressed,
                ]}
                accessibilityRole="button"
                accessibilityState={{ selected: isSelected }}
              >
                <AppText
                  variant="caption"
                  tone={isSelected ? 'accent' : 'secondary'}
                  style={isSelected ? styles.chipTextSelected : undefined}
                >
                  {room}
                </AppText>
              </Pressable>
            );
          })}
        </View>
      </View>

      <PrimaryButton
        label="Finish setup"
        onPress={onFinish}
        disabled={!canSave}
        loading={isSaving}
        fullWidth
        style={styles.finishButton}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: Spacing.three,
  },
  headerCopy: {
    gap: Spacing.two,
  },
  summaryPill: {
    borderRadius: Radius.lg,
    paddingVertical: Spacing.sm,
  },
  fieldGroup: {
    gap: Spacing.two,
  },
  input: {
    minHeight: 48,
    borderRadius: Radius.lg,
    borderWidth: 1,
    borderColor: RemoraColors.border,
    backgroundColor: RemoraColors.surface,
    paddingHorizontal: Spacing.three,
    color: RemoraColors.textPrimary,
    fontSize: 15,
  },
  chipsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.two,
  },
  chip: {
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.two,
    borderRadius: Radius.pill,
    borderWidth: 1,
    borderColor: RemoraColors.border,
    backgroundColor: RemoraColors.surface,
  },
  chipSelected: {
    borderColor: RemoraColors.accent,
    backgroundColor: RemoraColors.accentMuted,
  },
  chipTextSelected: {
    fontWeight: '600',
  },
  pressed: {
    opacity: 0.78,
  },
  finishButton: {
    marginTop: Spacing.two,
  },
});
