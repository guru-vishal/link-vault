import {
  Fingerprint,
  Globe,
  KeyRound,
  Lock,
  LogIn,
  UserPlus,
} from "lucide-react";

import ErrorPageLayout from "../components/ui/ErrorPageLayout";

const Unauthorized = () => {
  return (
    <ErrorPageLayout
      code="401"
      badgeLabel="Error 401 • Sign In Required"
      title="We need your vault key first"
      description="Your session has expired or you haven't signed in yet. Unlock your LinkVault account to access your saved bookmarks, collections, and tags."
      icon={KeyRound}
      iconClassName="lv-key-sway"
      theme="violet"
      floatingPills={[
        {
          label: "Key required",
          icon: KeyRound,
          iconColor: "text-violet-500",
          position: "left-[9%] top-[30%]",
          rotate: "-4deg",
        },
        {
          label: "Verify identity",
          icon: Fingerprint,
          iconColor: "text-fuchsia-500",
          position: "right-[9%] top-[34%]",
          rotate: "4deg",
        },
        {
          label: "Session locked",
          icon: Lock,
          iconColor: "text-indigo-500",
          position: "bottom-[24%] left-[12%]",
          rotate: "3deg",
        },
      ]}
      primaryAction={{
        label: "Sign In to Unlock",
        to: "/login",
        icon: LogIn,
      }}
      secondaryAction={{
        label: "Create Account",
        to: "/register",
        icon: UserPlus,
      }}
      quickLinks={[
        { label: "Home", to: "/", icon: Lock },
        { label: "Shared Collections", to: "/shared", icon: Globe },
      ]}
    />
  );
};

export default Unauthorized;
