import { MouseEvent, ReactNode } from "react";
import { toast } from "sonner";

export const SHOP_PHONE_PRIMARY_E164 = "+918012828234";
export const SHOP_PHONE_SECONDARY_E164 = "+919025952536";
export const SHOP_PHONE_PRIMARY_DISPLAY = "+91 80128 28234";
export const SHOP_PHONE_SECONDARY_DISPLAY = "+91 90259 52536";
export const SHOP_PHONE_BOTH_DISPLAY = `${SHOP_PHONE_PRIMARY_DISPLAY} / ${SHOP_PHONE_SECONDARY_DISPLAY}`;
export const WHATSAPP_ORDER_E164 = "918012828234";
const CALL_FALLBACK_KEY = "call_now_secondary_until";
const CALL_FALLBACK_WINDOW_MS = 10 * 60 * 1000;

const isLikelyMobileDevice = () =>
  /Android|iPhone|iPad|iPod|IEMobile|Opera Mini|Mobile/i.test(navigator.userAgent);

type CallNowLinkProps = {
  className?: string;
  children?: ReactNode;
  onClick?: (event: MouseEvent<HTMLAnchorElement>) => void;
  phoneE164?: string;
  phoneDisplay?: string;
};

const CallNowLink = ({ className, children, onClick, phoneE164, phoneDisplay }: CallNowLinkProps) => {
  const currentE164 = phoneE164 ?? SHOP_PHONE_PRIMARY_E164;
  const currentDisplay = phoneDisplay ?? SHOP_PHONE_PRIMARY_DISPLAY;

  const shouldCallSecondaryNext = () => {
    const storedValue = sessionStorage.getItem(CALL_FALLBACK_KEY);
    if (!storedValue) return false;
    const expiresAt = Number(storedValue);
    if (!Number.isFinite(expiresAt) || expiresAt < Date.now()) {
      sessionStorage.removeItem(CALL_FALLBACK_KEY);
      return false;
    }
    return true;
  };

  const markSecondaryAsNext = () => {
    const expiresAt = Date.now() + CALL_FALLBACK_WINDOW_MS;
    sessionStorage.setItem(CALL_FALLBACK_KEY, String(expiresAt));
  };

  const handleClick = async (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);
    if (event.defaultPrevented) return;

    if (isLikelyMobileDevice()) {
      if (phoneE164) return;

      event.preventDefault();
      const useSecondaryNumber = shouldCallSecondaryNext();
      const numberToCall = useSecondaryNumber ? SHOP_PHONE_SECONDARY_E164 : SHOP_PHONE_PRIMARY_E164;

      if (useSecondaryNumber) {
        sessionStorage.removeItem(CALL_FALLBACK_KEY);
      } else {
        markSecondaryAsNext();
        toast.message(`If not answered, tap Call Now again to call ${SHOP_PHONE_SECONDARY_DISPLAY}.`);
      }

      window.location.href = `tel:${numberToCall}`;
      return;
    }

    event.preventDefault();
    const copyValue = phoneDisplay ?? SHOP_PHONE_BOTH_DISPLAY;

    try {
      await navigator.clipboard.writeText(copyValue);
      toast.success(`Phone number copied: ${copyValue}`);
    } catch {
      toast.message(`Call us at ${copyValue}`);
    }
  };

  return (
    <a href={`tel:${currentE164}`} className={className} onClick={handleClick}>
      {children ?? currentDisplay}
    </a>
  );
};

export default CallNowLink;
