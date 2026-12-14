import { Link } from "@tanstack/react-router";
import {
  AppWindowIcon,
  BookOpenTextIcon,
  BoxesIcon,
  EllipsisVerticalIcon,
  InfoIcon,
} from "lucide-react";
import { useEffect, useState } from "react";

import { AboutDialog } from "#components/common/aboutDialog";
import { Button } from "#components/shadcn/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "#components/shadcn/dropdown-menu";

import { platform } from "#lib/platform";
import { openExternal } from "#lib/utils";
import { getAppName } from "#lib/version";

interface AppMenuProps {
  showChangeWorkspace?: boolean;
  showNewWindow?: boolean;
  documentationUrl?: string;
}

export function AppMenu({
  showChangeWorkspace = false,
  showNewWindow = false,
  documentationUrl = "https://pixi.prefix.dev/",
}: AppMenuProps) {
  const [isAboutDialogOpen, setIsAboutDialogOpen] = useState(false);
  const [appName, setAppName] = useState<string>("");

  useEffect(() => {
    getAppName().then(setAppName);
  }, []);

  const handleNewWindow = async () => {
    try {
      await platform.openNewWindow();
    } catch (error) {
      console.error("Failed to open new window:", error);
    }
  };

  const handleDocumentation = () => {
    openExternal(documentationUrl);
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon">
          <EllipsisVerticalIcon />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        {showChangeWorkspace && (
          <DropdownMenuItem asChild>
            <Link to={"/"}>
              <BoxesIcon /> Change Workspace
            </Link>
          </DropdownMenuItem>
        )}
        {showChangeWorkspace && <DropdownMenuSeparator />}
        {showNewWindow && (
          <DropdownMenuItem onClick={handleNewWindow}>
            <AppWindowIcon /> New Window
          </DropdownMenuItem>
        )}
        <DropdownMenuItem onClick={handleDocumentation}>
          <BookOpenTextIcon /> Documentation
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => setIsAboutDialogOpen(true)}>
          <InfoIcon /> About {appName}
        </DropdownMenuItem>
      </DropdownMenuContent>

      {isAboutDialogOpen && (
        <AboutDialog
          open={true}
          onOpenChange={(open) => !open && setIsAboutDialogOpen(false)}
        />
      )}
    </DropdownMenu>
  );
}
