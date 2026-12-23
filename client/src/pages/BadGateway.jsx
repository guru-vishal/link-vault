import {
  CloudOff,
  Globe,
  Home,
  RefreshCw,
  Router,
  Unplug,
} from "lucide-react";

import ErrorPageLayout from "../components/ui/ErrorPageLayout";

const BadGateway = () => {
  return (
    <ErrorPageLayout
      code="502"
      badgeLabel="Error 502 • Gateway Unreachable"
      title="Our upstream vault didn't respond"
      description="The API server might be waking up or restarting behind the scenes. Give it a moment and hit retry to reconnect to your LinkVault."
      icon={Unplug}
      theme="cyan"
      floatingPills={[
        {
          label: "Server waking up",
          icon: Router,
          iconColor: "text-cyan-600",
          position: "left-[9%] top-[30%]",
          rotate: "-4deg",
        },
        {
          label: "Temporary gap",
          icon: CloudOff,
          iconColor: "text-sky-500",
          position: "right-[9%] top-[34%]",
          rotate: "4deg",
        },
        {
          label: "Retry in a moment",
          icon: RefreshCw,
          iconColor: "text-indigo-500",
          position: "bottom-[24%] right-[12%]",
          rotate: "-3deg",
        },
      ]}
      primaryAction={{
        label: "Retry Connection",
        onClick: () => window.location.reload(),
        icon: RefreshCw,
      }}
      secondaryAction={{
        label: "Return Home",
        to: "/",
        icon: Home,
      }}
      quickLinks={[{ label: "Shared Collections", to: "/shared", icon: Globe }]}
    />
  );
};

export default BadGateway;
