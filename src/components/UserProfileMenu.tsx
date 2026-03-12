import { useEffect, useMemo, useState } from "react";
import { LogOut, UserCircle2 } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useLanguage } from "@/contexts/LanguageContext";

type ProfileForm = {
  displayName: string;
  phone: string;
  city: string;
  avatarUrl: string;
};

const initialProfileForm: ProfileForm = {
  displayName: "",
  phone: "",
  city: "",
  avatarUrl: "",
};

const getFallbackName = (email?: string | null) => {
  if (!email) return "User";
  return email.split("@")[0];
};

const initialsFromName = (name: string) => {
  const tokens = name
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2);
  if (tokens.length === 0) return "U";
  return tokens.map((token) => token[0]?.toUpperCase() ?? "").join("");
};

const UserProfileMenu = () => {
  const { user, signOut } = useAuth();
  const { t } = useLanguage();
  const [openProfileDialog, setOpenProfileDialog] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [profileForm, setProfileForm] = useState<ProfileForm>(initialProfileForm);

  useEffect(() => {
    if (!user) {
      setProfileForm(initialProfileForm);
      return;
    }

    let cancelled = false;
    const loadProfile = async () => {
      const { data, error } = await supabase
        .from("profiles")
        .select("display_name, phone, city, avatar_url")
        .eq("user_id", user.id)
        .maybeSingle();

      if (cancelled) return;

      if (error) {
        toast.error(t.profile.loadError);
        return;
      }

      const fallbackName = (user.user_metadata?.display_name as string | undefined) ?? getFallbackName(user.email);
      setProfileForm({
        displayName: data?.display_name ?? fallbackName,
        phone: data?.phone ?? "",
        city: data?.city ?? "",
        avatarUrl: data?.avatar_url ?? "",
      });
    };

    void loadProfile();
    return () => {
      cancelled = true;
    };
  }, [user, t.profile.loadError]);

  const displayName = useMemo(() => {
    return profileForm.displayName.trim() || getFallbackName(user?.email);
  }, [profileForm.displayName, user?.email]);

  const handleSaveProfile = async () => {
    if (!user) return;

    setIsSaving(true);
    const { error } = await supabase.from("profiles").upsert(
      {
        user_id: user.id,
        display_name: profileForm.displayName.trim() || null,
        phone: profileForm.phone.trim() || null,
        city: profileForm.city.trim() || null,
        avatar_url: profileForm.avatarUrl.trim() || null,
      },
      { onConflict: "user_id" },
    );
    setIsSaving(false);

    if (error) {
      toast.error(error.message || t.profile.saveError);
      return;
    }

    toast.success(t.profile.saveSuccess);
    setOpenProfileDialog(false);
  };

  const handleSignOut = async () => {
    await signOut();
    toast.success(t.profile.signOutSuccess);
  };

  if (!user) return null;

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <button
            type="button"
            className="inline-flex items-center justify-center rounded-full border border-foreground/30 p-1 transition-colors hover:bg-foreground/10"
            aria-label={t.profile.menuOpen}
          >
            <Avatar className="h-8 w-8">
              <AvatarImage src={profileForm.avatarUrl || undefined} alt={displayName} />
              <AvatarFallback>{initialsFromName(displayName)}</AvatarFallback>
            </Avatar>
          </button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-64">
          <DropdownMenuLabel>
            <p className="font-semibold text-foreground">{displayName}</p>
            <p className="text-xs text-muted-foreground mt-0.5 break-all">{user.email}</p>
          </DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem
            onSelect={(event) => {
              event.preventDefault();
              setOpenProfileDialog(true);
            }}
          >
            <UserCircle2 className="h-4 w-4 mr-2" /> {t.profile.myProfile}
          </DropdownMenuItem>
          <DropdownMenuItem onSelect={handleSignOut}>
            <LogOut className="h-4 w-4 mr-2" /> {t.profile.signOut}
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <Dialog open={openProfileDialog} onOpenChange={setOpenProfileDialog}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>{t.profile.profileTitle}</DialogTitle>
            <DialogDescription>{t.profile.profileDescription}</DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="profile-display-name">{t.profile.fullName}</Label>
              <Input
                id="profile-display-name"
                value={profileForm.displayName}
                onChange={(event) =>
                  setProfileForm((prev) => ({
                    ...prev,
                    displayName: event.target.value,
                  }))
                }
                placeholder={t.profile.enterName}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="profile-phone">{t.profile.phoneNumber}</Label>
              <Input
                id="profile-phone"
                value={profileForm.phone}
                onChange={(event) =>
                  setProfileForm((prev) => ({
                    ...prev,
                    phone: event.target.value,
                  }))
                }
                placeholder={t.profile.enterPhone}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="profile-city">{t.profile.city}</Label>
              <Input
                id="profile-city"
                value={profileForm.city}
                onChange={(event) =>
                  setProfileForm((prev) => ({
                    ...prev,
                    city: event.target.value,
                  }))
                }
                placeholder={t.profile.enterCity}
              />
            </div>
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => setOpenProfileDialog(false)} disabled={isSaving}>
              {t.common.cancel}
            </Button>
            <Button type="button" onClick={handleSaveProfile} disabled={isSaving}>
              {isSaving ? t.profile.saving : t.profile.saveDetails}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default UserProfileMenu;
