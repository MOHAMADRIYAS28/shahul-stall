import { MouseEvent, ReactNode } from "react";

export const SHOP_PHONE_PRIMARY_E164 = "+918012828234";
export const SHOP_PHONE_PRIMARY_DISPLAY = "+91 80128 28234";
export const WHATSAPP_ORDER_E164 = "918012828234";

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

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);
    if (event.defaultPrevented) return;

    // Force dial action so it still works even if parent state updates unmount the link.
    event.preventDefault();
    window.location.href = `tel:${currentE164}`;
  };

  return (
    <a href={`tel:${currentE164}`} className={className} onClick={handleClick}>
      {children ?? currentDisplay}
    </a>
  );
};

export default CallNowLink;
