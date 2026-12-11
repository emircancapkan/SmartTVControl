import { router, useLocalSearchParams } from 'expo-router';
import { useSQLiteContext } from 'expo-sqlite';
import { useEffect, useMemo, useRef, useState } from 'react';

import { ConnectedStepView } from '@/components/add-tv/ConnectedStepView';
import { DiscoveredListStepView } from '@/components/add-tv/DiscoveredListStepView';
import { ManualIpStepView } from '@/components/add-tv/ManualIpStepView';
import { NameTvStepView } from '@/components/add-tv/NameTvStepView';
import { PairingStepView } from '@/components/add-tv/PairingStepView';
import { ScanStepView } from '@/components/add-tv/ScanStepView';
import { SetupProgressHeader } from '@/components/add-tv/SetupProgressHeader';
import { ScreenContainer } from '@/components/ui';
import {
  PLATFORM_SHORT_LABEL_MAP,
  ROOM_OPTIONS,
  TV_PLATFORMS,
} from '@/constants/platforms';
import { discoveryService } from '@/services/discovery/discoveryService';
import { useDeviceStore } from '@/stores';
import type { DiscoveredTVPreview, TVPlatform } from '@/types';

type SetupMode = 'platform' | 'manual-ip';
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
  const { platform: rawPlatform, mode: rawMode } =
    useLocalSearchParams<{ platform?: string; mode?: string }>();
  const platform: TVPlatform = isValidPlatform(rawPlatform)
    ? rawPlatform
    : 'android_tv';
  const mode: SetupMode = rawMode === 'manual-ip' ? 'manual-ip' : 'platform';

  const db = useSQLiteContext();
  const saveDevice = useDeviceStore((state) => state.saveDevice);

  const platformConfig = useMemo(
    () =>
      TV_PLATFORMS.find((item) => item.platform === platform) ?? TV_PLATFORMS[0],
    [platform]
  );

  const [step, setStep] = useState<SetupStep>(1);
  const [selectedDevice, setSelectedDevice] =
    useState<DiscoveredTVPreview | null>(null);
  const [tvName, setTvName] = useState('');
  const [selectedRoom, setSelectedRoom] =
    useState<string>(ROOM_OPTIONS[0]);
  const [isSaving, setIsSaving] = useState(false);
  const [discoveredDevices, setDiscoveredDevices] =
    useState<DiscoveredTVPreview[]>([]);
  const [isScanning, setIsScanning] = useState(false);

  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    return () => {
      abortRef.current?.abort();
    };
  }, []);

  useEffect(() => {
    if (step !== 1 || mode !== 'platform') {
      return;
    }

    const controller = new AbortController();
    abortRef.current = controller;
    setIsScanning(true);

    void discoveryService
      .discover(platform)
      .then((devices) => {
        if (controller.signal.aborted) {
          return;
        }
        setDiscoveredDevices(devices);
        setIsScanning(false);
        setStep(2);
      })
      .catch(() => {
        if (controller.signal.aborted) {
          return;
        }
        setDiscoveredDevices([]);
        setIsScanning(false);
        setStep(2);
      });

    return () => {
      controller.abort();
      abortRef.current = null;
    };
  }, [step, mode, platform]);

  const handleBack = () => {
    if (step === 1 || step === 2) {
      router.back();
      return;
    }
    setStep(2);
  };

  const handleSelectDiscovered = (device: DiscoveredTVPreview) => {
    setSelectedDevice(device);
    setTvName(device.name);
    setStep(3);
  };

  const handleManualDeviceFound = (ipAddress: string, nextPlatform: TVPlatform) => {
    const label = PLATFORM_SHORT_LABEL_MAP[nextPlatform];
    const brand = label.split(' / ')[0].split(' ')[0];
    const device: DiscoveredTVPreview = {
      id: `manual_${ipAddress}`,
      name: `${brand} TV`,
      brand,
      model: 'TV',
      ipAddress,
      platform: nextPlatform,
      connectionType: nextPlatform === 'infrared' ? 'ir' : 'wifi',
      reachable: true,
    };
    setSelectedDevice(device);
    setTvName(device.name);
    setStep(2);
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

  const activeDevice = selectedDevice ?? undefined;
  const totalSteps = mode === 'manual-ip' ? 2 : 5;

  return (
    <ScreenContainer
      scrollable={step === 2 || step === 5}
      edges={['top', 'bottom', 'left', 'right']}
    >
      <SetupProgressHeader
        currentStep={step}
        totalSteps={totalSteps}
        onBackPress={handleBack}
      />

      {mode === 'platform' && step === 1 ? (
        <ScanStepView
          platformLabel={PLATFORM_SHORT_LABEL_MAP[platform]}
          connectionType={platformConfig.connectionType}
          isScanning={isScanning}
          onCancel={() => {
            abortRef.current?.abort();
            router.back();
          }}
        />
      ) : null}

      {mode === 'manual-ip' && step === 1 ? (
        <ManualIpStepView
          platform={platform}
          onDeviceFound={handleManualDeviceFound}
          onCancel={() => router.back()}
        />
      ) : null}

      {step === 2 && mode === 'platform' ? (
        <DiscoveredListStepView
          devices={discoveredDevices}
          onSelectDevice={handleSelectDiscovered}
          onScanAgain={() => setStep(1)}
          onAddManualIp={() => {
            router.push({
              pathname: '/add-tv/setup',
              params: { platform, mode: 'manual-ip' },
            });
          }}
        />
      ) : null}

      {step === 2 && mode === 'manual-ip' && activeDevice ? (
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
