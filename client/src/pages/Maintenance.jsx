import {
  Cog,
  Globe,
  Home,
  RefreshCw,
  Sparkles,
  Wrench,
} from "lucide-react";

import ErrorPageLayout from "../components/ui/ErrorPageLayout";

const Maintenance = () => {
  return (
    <ErrorPageLayout
      code="503"
      badgeLabel="Error 503 • Maintenance"
      title="We're polishing and upgrading the vault"
      description="LinkVault is temporarily offline for quick scheduled maintenance and upgrades. Your knowledge vault will be back online brighter than ever shortly."
      icon={Cog}
      iconClassName="lv-spin-slow"
      theme="cyan"
      floatingPills={[
        {
          label: "Upgrading systems",
          icon: Wrench,
          iconColor: "text-cyan-600",
          position: "left-[9%] top-[30%]",
          rotate: "-4deg",
        },
        {
          label: "New polish incoming",
          icon: Sparkles,
          iconColor: "text-sky-500",
          position: "right-[9%] top-[34%]",
          rotate: "4deg",
        },
        {
          label: "Back very soon",
          icon: RefreshCw,
          iconColor: "text-indigo-500",
          position: "bottom-[24%] right-[12%]",
          rotate: "-3deg",
        },
      ]}
      primaryAction={{
        label: "Check Again",
        onClick: () => window.location.reload(),
        icon: RefreshCw,
      }}
      secondaryAction={{
        label: "Return Home",
        to: "/",
        icon: Home,
      }}
      quickLinks={[
        { label: "Shared Collections", to: "/shared", icon: Globe },
      ]}
    />
  );
};

export default Maintenance;
