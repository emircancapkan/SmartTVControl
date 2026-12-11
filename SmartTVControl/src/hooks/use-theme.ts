import { Colors, RemoraColors } from '@/constants/theme';

export function useTheme() {
  return {
    ...Colors.dark,
    ...RemoraColors,
  };
}
