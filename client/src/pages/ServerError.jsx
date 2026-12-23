import {
  Activity,
  Bug,
  Globe,
  Home,
  RefreshCw,
  ServerCrash,
  Wrench,
} from "lucide-react";

import ErrorPageLayout from "../components/ui/ErrorPageLayout";

const ServerError = ({ onRetry }) => {
  const handleRetry = () => {
    if (onRetry) {
      onRetry();
    } else {
      window.location.reload();
    }
  };

  return (
    <ErrorPageLayout
      code="500"
      badgeLabel="Error 500 • Server Hiccup"
      title="Our vault gears jammed for a moment"
      description="Something unexpected happened on our side — your saved bookmarks, collections, and tags are safe. Give it another try in a second."
      icon={ServerCrash}
      theme="amber"
      floatingPills={[
        {
          label: "Unexpected glitch",
          icon: Bug,
          iconColor: "text-amber-500",
          position: "left-[9%] top-[30%]",
          rotate: "-4deg",
        },
        {
          label: "Systems checking",
          icon: Activity,
          iconColor: "text-orange-500",
          position: "right-[9%] top-[34%]",
          rotate: "4deg",
        },
        {
          label: "Data stays safe",
          icon: Wrench,
          iconColor: "text-rose-500",
          position: "bottom-[24%] right-[12%]",
          rotate: "-3deg",
        },
      ]}
      primaryAction={{
        label: "Try Again",
        onClick: handleRetry,
        icon: RefreshCw,
      }}
      secondaryAction={{
        label: "Back to Dashboard",
        to: "/dashboard",
        icon: Home,
      }}
      quickLinks={[
        { label: "Shared Collections", to: "/shared", icon: Globe },
        { label: "Sign In", to: "/login", icon: Home },
      ]}
    />
  );
};

export default ServerError;
