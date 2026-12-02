import { ClassicStandbyView } from "./classic-standby-view";
import { useHomeSettings } from "./home-settings-context";
import { MetroTileGrid } from "./metro-tiles";
import type { WakeWordStatusView } from "./voice/use-wake-word-listener";

interface StandbyViewProps {
  onActivate: (prefill?: string) => void;
  nightActive: boolean;
  wakeWordStatus?: WakeWordStatusView;
}

export function StandbyView({
  onActivate,
  nightActive,
  wakeWordStatus,
}: StandbyViewProps) {
  const { uiStyle } = useHomeSettings();
  if (uiStyle === "classic") {
    return (
      <ClassicStandbyView
        onActivate={onActivate}
        nightActive={nightActive}
        wakeWordStatus={wakeWordStatus}
      />
    );
  }
  return (
    <MetroTileGrid
      onActivate={onActivate}
      nightActive={nightActive}
      wakeWordStatus={wakeWordStatus}
    />
  );
}
