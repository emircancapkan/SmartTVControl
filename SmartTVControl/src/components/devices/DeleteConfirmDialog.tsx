import { Modal, Pressable, StyleSheet, View } from 'react-native';

import { AppText, PrimaryButton, SurfaceCard } from '@/components/ui';
import { Radius, RemoraColors, Spacing } from '@/constants/theme';

export interface DeleteConfirmDialogProps {
  visible: boolean;
  deviceName: string;
  onCancel: () => void;
  onDelete: () => void;
}

export function DeleteConfirmDialog({
  visible,
  deviceName,
  onCancel,
  onDelete,
}: DeleteConfirmDialogProps) {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onCancel}
      style={styles.backdrop}
    >
      <Pressable onPress={onCancel} style={styles.backdrop} accessibilityLabel="Dismiss" />
      <SurfaceCard variant="surface" padding="four" style={styles.card}>
        <AppText variant="subtitle" style={styles.title}>
          Remove TV?
        </AppText>
        <AppText variant="caption" tone="secondary" style={styles.description}>
          {`"${deviceName}" will be removed from your televisions.`}
        </AppText>

        <View style={styles.buttonRow}>
          <PrimaryButton
            label="Cancel"
            variant="ghost"
            onPress={onCancel}
            fullWidth
          />
          <PrimaryButton
            label="Remove"
            variant="danger"
            onPress={onDelete}
            fullWidth
            style={styles.deleteButton}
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
  buttonRow: {
    flexDirection: 'row',
    gap: Spacing.two,
    width: '100%',
  },
  deleteButton: {
    flex: 1,
  },
});
