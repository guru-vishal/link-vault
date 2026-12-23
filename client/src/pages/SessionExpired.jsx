import {
  ClockAlert,
  Globe,
  KeyRound,
  LockKeyhole,
  LogIn,
  ShieldCheck,
} from "lucide-react";

import ErrorPageLayout from "../components/ui/ErrorPageLayout";

const SessionExpired = () => {
  return (
    <ErrorPageLayout
      code="440"
      badgeLabel="Session Timed Out • Auto-Locked"
      title="Your vault auto-locked for safety"
      description="It looks like you've been away for a while, so we safely closed your session. Sign back in to pick up right where you left off."
      icon={ClockAlert}
      iconClassName="lv-key-sway"
      theme="violet"
      floatingPills={[
        {
          label: "Auto-lock active",
          icon: LockKeyhole,
          iconColor: "text-violet-500",
          position: "left-[9%] top-[30%]",
          rotate: "-4deg",
        },
        {
          label: "Vault protected",
          icon: ShieldCheck,
          iconColor: "text-fuchsia-500",
          position: "right-[9%] top-[34%]",
          rotate: "4deg",
        },
        {
          label: "Ready to unlock",
          icon: KeyRound,
          iconColor: "text-indigo-500",
          position: "bottom-[24%] left-[12%]",
          rotate: "3deg",
        },
      ]}
      primaryAction={{
        label: "Sign In Again",
        to: "/login",
        icon: LogIn,
      }}
      secondaryAction={{
        label: "Shared Collections",
        to: "/shared",
        icon: Globe,
      }}
      quickLinks={[
        { label: "Create Account", to: "/register", icon: KeyRound },
      ]}
    />
  );
};

export default SessionExpired;
