import {
  ArchiveX,
  Eraser,
  Globe,
  Home,
  Trash2,
  Wind,
} from "lucide-react";

import ErrorPageLayout from "../components/ui/ErrorPageLayout";

const Gone = () => {
  return (
    <ErrorPageLayout
      code="410"
      badgeLabel="Error 410 • Permanently Gone"
      title="This shared vault is gone for good"
      description="The collection or link you opened has been permanently deleted or its share link was revoked. It won't be coming back to this address."
      icon={Trash2}
      theme="rose"
      floatingPills={[
        {
          label: "Link revoked",
          icon: ArchiveX,
          iconColor: "text-rose-500",
          position: "left-[9%] top-[30%]",
          rotate: "-5deg",
        },
        {
          label: "Removed forever",
          icon: Eraser,
          iconColor: "text-amber-500",
          position: "right-[9%] top-[34%]",
          rotate: "4deg",
        },
        {
          label: "Empty shelf",
          icon: Wind,
          iconColor: "text-orange-500",
          position: "bottom-[24%] left-[12%]",
          rotate: "3deg",
        },
      ]}
      primaryAction={{
        label: "Browse Shared Collections",
        to: "/shared",
        icon: Globe,
      }}
      secondaryAction={{
        label: "Back to Dashboard",
        to: "/dashboard",
        icon: Home,
      }}
      quickLinks={[{ label: "Welcome", to: "/welcome", icon: Home }]}
    />
  );
};

export default Gone;
