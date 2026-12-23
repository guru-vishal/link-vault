import {
  FileWarning,
  Globe,
  Home,
  Link2Off,
  RotateCcw,
  Terminal,
} from "lucide-react";

import ErrorPageLayout from "../components/ui/ErrorPageLayout";

const BadRequest = () => {
  return (
    <ErrorPageLayout
      code="400"
      badgeLabel="Error 400 • Bad Request"
      title="That link looks a bit tangled"
      description="The request couldn't be understood — there may be a typo in the URL, an invalid share ID, or a malformed parameter."
      icon={FileWarning}
      theme="amber"
      floatingPills={[
        {
          label: "Malformed link",
          icon: Link2Off,
          iconColor: "text-amber-600",
          position: "left-[9%] top-[30%]",
          rotate: "-4deg",
        },
        {
          label: "Invalid format",
          icon: Terminal,
          iconColor: "text-orange-500",
          position: "right-[9%] top-[34%]",
          rotate: "4deg",
        },
        {
          label: "Double-check URL",
          icon: RotateCcw,
          iconColor: "text-rose-500",
          position: "bottom-[24%] left-[12%]",
          rotate: "3deg",
        },
      ]}
      primaryAction={{
        label: "Back to Dashboard",
        to: "/dashboard",
        icon: Home,
      }}
      secondaryAction={{
        label: "Shared Collections",
        to: "/shared",
        icon: Globe,
      }}
      quickLinks={[{ label: "Welcome Guide", to: "/welcome", icon: RotateCcw }]}
    />
  );
};

export default BadRequest;
