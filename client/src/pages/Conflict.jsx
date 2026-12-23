import {
  CopyCheck,
  Folder,
  GitMerge,
  Globe,
  Home,
  Layers,
} from "lucide-react";

import ErrorPageLayout from "../components/ui/ErrorPageLayout";

const Conflict = () => {
  return (
    <ErrorPageLayout
      code="409"
      badgeLabel="Error 409 • Resource Conflict"
      title="That entry is already in your vault"
      description="Looks like a collection, tag, or bookmark with the same details already exists — or someone updated it right before you did."
      icon={GitMerge}
      theme="violet"
      floatingPills={[
        {
          label: "Duplicate detected",
          icon: CopyCheck,
          iconColor: "text-violet-500",
          position: "left-[9%] top-[30%]",
          rotate: "-4deg",
        },
        {
          label: "State out of sync",
          icon: Layers,
          iconColor: "text-fuchsia-500",
          position: "right-[9%] top-[34%]",
          rotate: "4deg",
        },
        {
          label: "Keep things unique",
          icon: Folder,
          iconColor: "text-indigo-500",
          position: "bottom-[24%] right-[12%]",
          rotate: "-3deg",
        },
      ]}
      primaryAction={{
        label: "Open My Collections",
        to: "/collections",
        icon: Folder,
      }}
      secondaryAction={{
        label: "Back to Dashboard",
        to: "/dashboard",
        icon: Home,
      }}
      quickLinks={[{ label: "Shared Collections", to: "/shared", icon: Globe }]}
    />
  );
};

export default Conflict;
