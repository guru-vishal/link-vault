import {
  EyeOff,
  Globe,
  Home,
  LockKeyhole,
  ShieldAlert,
  ShieldCheck,
} from "lucide-react";

import ErrorPageLayout from "../components/ui/ErrorPageLayout";

const Forbidden = () => {
  return (
    <ErrorPageLayout
      code="403"
      badgeLabel="Error 403 • Access Forbidden"
      title="This vault chamber is sealed"
      description="You don't have permission to open this resource. It may belong to another user or be marked as private — try browsing public collections instead."
      icon={ShieldAlert}
      theme="rose"
      floatingPills={[
        {
          label: "Private vault",
          icon: LockKeyhole,
          iconColor: "text-rose-500",
          position: "left-[9%] top-[30%]",
          rotate: "-4deg",
        },
        {
          label: "Protected content",
          icon: ShieldCheck,
          iconColor: "text-amber-500",
          position: "right-[9%] top-[34%]",
          rotate: "4deg",
        },
        {
          label: "Restricted view",
          icon: EyeOff,
          iconColor: "text-orange-500",
          position: "bottom-[24%] right-[12%]",
          rotate: "-3deg",
        },
      ]}
      primaryAction={{
        label: "Return to Dashboard",
        to: "/dashboard",
        icon: Home,
      }}
      secondaryAction={{
        label: "Browse Shared Collections",
        to: "/shared",
        icon: Globe,
      }}
      quickLinks={[
        { label: "Sign In", to: "/login", icon: LockKeyhole },
        { label: "My Bookmarks", to: "/bookmarks", icon: ShieldCheck },
      ]}
    />
  );
};

export default Forbidden;
