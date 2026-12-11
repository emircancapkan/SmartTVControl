import { router, useLocalSearchParams } from 'expo-router';
import { useSQLiteContext } from 'expo-sqlite';
import { useEffect, useMemo, useState } from 'react';

import { ConnectedStepView } from '@/components/add-tv/ConnectedStepView';
import { DiscoveredListStepView } from '@/components/add-tv/DiscoveredListStepView';
import { NameTvStepView } from '@/components/add-tv/NameTvStepView';
import { PairingStepView } from '@/components/add-tv/PairingStepView';
import { ScanStepView } from '@/components/add-tv/ScanStepView';
import { SetupProgressHeader } from '@/components/add-tv/SetupProgressHeader';
import { ScreenContainer } from '@/components/ui';
import {
  DISCOVERED_TV_PREVIEWS,
  PLATFORM_SHORT_LABEL_MAP,
  ROOM_OPTIONS,
  TV_PLATFORMS,
} from '@/constants/platforms';
import { useDeviceStore } from '@/stores';
import type { DiscoveredTVPreview, TVPlatform } from '@/types';

type SetupStep = 1 | 2 | 3 | 4 | 5;

function isValidPlatform(value: unknown): value is TVPlatform {
  return (
    value === 'android_tv' ||
    value === 'samsung_tizen' ||
    value === 'lg_webos' ||
    value === 'infrared'
  );
}

export default function AddTvSetupFlowScreen() {
  const { platform: rawPlatform } = useLocalSearchParams<{ platform?: string }>();
  const platform: TVPlatform = isValidPlatform(rawPlatform)
    ? rawPlatform
    : 'android_tv';

  const db = useSQLiteContext();
  const saveDevice = useDeviceStore((state) => state.saveDevice);

  const platformConfig = useMemo(
    () =>
      TV_PLATFORMS.find((item) => item.platform === platform) ?? TV_PLATFORMS[0],
    [platform]
  );
  const discoveredDevices = useMemo(
    () => DISCOVERED_TV_PREVIEWS[platform] ?? [],
    [platform]
  );

  const [step, setStep] = useState<SetupStep>(1);
  const [selectedDevice, setSelectedDevice] =
    useState<DiscoveredTVPreview | null>(null);
  const [tvName, setTvName] = useState('');
  const [selectedRoom, setSelectedRoom] = useState<string>(ROOM_OPTIONS[0]);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (step !== 1) {
      return;
    }
    const timer = setTimeout(() => {
      setStep(2);
    }, 1600);
    return () => clearTimeout(timer);
  }, [step]);

  useEffect(() => {
    if (step !== 3) {
      return;
    }
    const timer = setTimeout(() => {
      setStep(4);
    }, 1200);
    return () => clearTimeout(timer);
  }, [step]);

  const handleBack = () => {
    if (step === 1 || step === 2) {
      router.back();
      return;
    }
    if (step === 3 || step === 4) {
      setStep(2);
      return;
    }
    setStep(4);
  };

  const handleSelectDiscovered = (device: DiscoveredTVPreview) => {
    setSelectedDevice(device);
    setTvName(device.name);
    setStep(3);
  };

  const handleFinishSetup = async () => {
    if (!selectedDevice || isSaving) {
      return;
    }

    setIsSaving(true);
    try {
      await saveDevice(
        {
          name: tvName.trim() || selectedDevice.name,
          brand: selectedDevice.brand,
          model: selectedDevice.model,
          room: selectedRoom,
          platform: selectedDevice.platform,
          connectionType: selectedDevice.connectionType,
          ipAddress: selectedDevice.ipAddress,
        },
        db
      );
      router.replace('/(tabs)/remote');
    } finally {
      setIsSaving(false);
    }
  };

  const activeDevice = selectedDevice ?? discoveredDevices[0];

  return (
    <ScreenContainer
      scrollable={step === 2 || step === 5}
      edges={['top', 'bottom', 'left', 'right']}
    >
      <SetupProgressHeader currentStep={step} onBackPress={handleBack} />

      {step === 1 ? (
        <ScanStepView
          platformLabel={PLATFORM_SHORT_LABEL_MAP[platform]}
          connectionType={platformConfig.connectionType}
          onCancel={() => router.back()}
        />
      ) : null}

      {step === 2 ? (
        <DiscoveredListStepView
          devices={discoveredDevices}
          onSelectDevice={handleSelectDiscovered}
          onScanAgain={() => setStep(1)}
        />
      ) : null}

      {step === 3 && activeDevice ? (
        <PairingStepView
          device={activeDevice}
          onCancel={() => setStep(2)}
        />
      ) : null}

      {step === 4 && activeDevice ? (
        <ConnectedStepView
          device={activeDevice}
          onContinue={() => setStep(5)}
        />
      ) : null}

      {step === 5 && activeDevice ? (
        <NameTvStepView
          device={activeDevice}
          tvName={tvName}
          selectedRoom={selectedRoom}
          isSaving={isSaving}
          onChangeTvName={setTvName}
          onSelectRoom={setSelectedRoom}
          onFinish={() => {
            void handleFinishSetup();
          }}
        />
      ) : null}
    </ScreenContainer>
  );
}
