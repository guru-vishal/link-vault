import {
  Clock,
  Coffee,
  Globe,
  Hourglass,
  LogIn,
  ShieldCheck,
  Timer,
} from "lucide-react";

import ErrorPageLayout from "../components/ui/ErrorPageLayout";

const TooManyRequests = () => {
  return (
    <ErrorPageLayout
      code="429"
      badgeLabel="Error 429 • Rate Limited"
      title="Easy there — let the vault cool down"
      description="Too many requests arrived in a short window, so our security shield paused things briefly. Take a quick breather and try again in a minute."
      icon={Timer}
      iconClassName="lv-key-sway"
      theme="amber"
      floatingPills={[
        {
          label: "Cooldown active",
          icon: Hourglass,
          iconColor: "text-amber-500",
          position: "left-[9%] top-[30%]",
          rotate: "-5deg",
        },
        {
          label: "Grab a coffee",
          icon: Coffee,
          iconColor: "text-orange-500",
          position: "right-[9%] top-[34%]",
          rotate: "4deg",
        },
        {
          label: "Abuse shield on",
          icon: ShieldCheck,
          iconColor: "text-rose-500",
          position: "bottom-[24%] left-[12%]",
          rotate: "3deg",
        },
      ]}
      primaryAction={{
        label: "Back to Sign In",
        to: "/login",
        icon: LogIn,
      }}
      secondaryAction={{
        label: "Shared Collections",
        to: "/shared",
        icon: Globe,
      }}
      quickLinks={[
        { label: "Home", to: "/", icon: Clock },
      ]}
    />
  );
};

export default TooManyRequests;
