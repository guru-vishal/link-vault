import {
  CloudOff,
  Globe,
  Home,
  RefreshCw,
  SignalLow,
  WifiOff,
} from "lucide-react";

import ErrorPageLayout from "../components/ui/ErrorPageLayout";

const Offline = () => {
  return (
    <ErrorPageLayout
      code="OFF"
      badgeLabel="Connection Lost • Offline"
      title="You're currently disconnected"
      description="We couldn't reach LinkVault right now. Check your internet connection or Wi-Fi and hit reconnect to jump right back into your vault."
      icon={WifiOff}
      theme="slate"
      floatingPills={[
        {
          label: "No signal",
          icon: SignalLow,
          iconColor: "text-slate-500",
          position: "left-[9%] top-[30%]",
          rotate: "-4deg",
        },
        {
          label: "Sync paused",
          icon: CloudOff,
          iconColor: "text-sky-600",
          position: "right-[9%] top-[34%]",
          rotate: "4deg",
        },
        {
          label: "Waiting to retry",
          icon: RefreshCw,
          iconColor: "text-indigo-500",
          position: "bottom-[24%] right-[12%]",
          rotate: "-3deg",
        },
      ]}
      primaryAction={{
        label: "Reconnect",
        onClick: () => window.location.reload(),
        icon: RefreshCw,
      }}
      secondaryAction={{
        label: "Go to Dashboard",
        to: "/dashboard",
        icon: Home,
      }}
      quickLinks={[
        { label: "Shared Collections", to: "/shared", icon: Globe },
      ]}
    />
  );
};

export default Offline;
