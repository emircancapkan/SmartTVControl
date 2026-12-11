import { Modal, Pressable, StyleSheet, TextInput, View } from 'react-native';
import { useState } from 'react';

import { AppText, PrimaryButton, SurfaceCard } from '@/components/ui';
import { Radius, RemoraColors, Spacing } from '@/constants/theme';
import type { TVDevice } from '@/types';

export interface RenameDialogProps {
  visible: boolean;
  device: TVDevice;
  onCancel: () => void;
  onSave: (name: string) => void;
}

export function RenameDialog({
  visible,
  device,
  onCancel,
  onSave,
}: RenameDialogProps) {
  const [name, setName] = useState(device.name);

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={() => onCancel()}
      style={styles.backdrop}
    >
      <Pressable
        onPress={onCancel}
        style={styles.backdrop}
        accessibilityLabel="Dismiss"
      />
      <SurfaceCard variant="surface" padding="four" style={styles.card}>
        <AppText variant="subtitle" style={styles.title}>
          Rename TV
        </AppText>
        <AppText variant="caption" tone="secondary" style={styles.description}>
          New name for {device.name}
        </AppText>

        <TextInput
          value={name}
          onChangeText={setName}
          placeholder="TV name"
          placeholderTextColor={RemoraColors.textSecondary}
          selectionColor={RemoraColors.accent}
          style={styles.input}
          autoCorrect={false}
          autoCapitalize="words"
          maxLength={40}
        />

        <View style={styles.buttonRow}>
          <PrimaryButton
            label="Cancel"
            variant="ghost"
            onPress={onCancel}
            fullWidth
          />
          <PrimaryButton
            label="Save"
            onPress={() => onSave(name)}
            fullWidth
            style={styles.saveButton}
          />
        </View>
      </SurfaceCard>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.45)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: Spacing.three,
  },
  card: {
    width: '100%',
    maxWidth: 320,
    alignItems: 'center',
  },
  title: {
    textAlign: 'center',
    marginBottom: Spacing.xs,
  },
  description: {
    textAlign: 'center',
    marginBottom: Spacing.three,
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
    width: '100%',
    marginBottom: Spacing.two,
  },
  buttonRow: {
    flexDirection: 'row',
    gap: Spacing.two,
    width: '100%',
  },
  saveButton: {
    flex: 1,
  },
});
