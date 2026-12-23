import {
  Bookmark,
  Compass,
  Folder,
  Globe,
  HelpCircle,
  Home,
  SearchX,
  Unlink,
} from "lucide-react";

import ErrorPageLayout from "../components/ui/ErrorPageLayout";

const NotFound = () => {
  return (
    <ErrorPageLayout
      code="404"
      badgeLabel="Error 404 • Broken Link"
      title="This link drifted out of the vault"
      description="We searched every shelf, folder, and tag — but the page you're looking for doesn't exist or has been moved somewhere safer."
      icon={Unlink}
      theme="indigo"
      floatingPills={[
        {
          label: "Page missing",
          icon: SearchX,
          iconColor: "text-indigo-500",
          position: "left-[9%] top-[30%]",
          rotate: "-5deg",
        },
        {
          label: "Off the map",
          icon: Compass,
          iconColor: "text-sky-500",
          position: "right-[9%] top-[34%]",
          rotate: "4deg",
        },
        {
          label: "Where did it go?",
          icon: HelpCircle,
          iconColor: "text-violet-500",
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
      quickLinks={[
        { label: "Bookmarks", to: "/bookmarks", icon: Bookmark },
        { label: "Collections", to: "/collections", icon: Folder },
        { label: "Tags", to: "/tags", icon: Compass },
      ]}
    />
  );
};

export default NotFound;
