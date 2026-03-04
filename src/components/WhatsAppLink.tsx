import { AnchorHTMLAttributes, MouseEvent, ReactNode } from "react";

type WhatsAppLinkProps = {
  phone: string;
  message?: string;
  children: ReactNode;
} & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href">;

const onlyDigits = (value: string) => value.replace(/\D/g, "");

const buildWhatsAppUrl = (phone: string, message?: string) => {
  const phoneDigits = onlyDigits(phone);
  const baseUrl = "https://api.whatsapp.com/send";
  const params = new URLSearchParams({ phone: phoneDigits });
  if (message) params.set("text", message);
  return `${baseUrl}?${params.toString()}`;
};

const WhatsAppLink = ({
  phone,
  message,
  children,
  onClick,
  target = "_blank",
  rel = "noopener noreferrer",
  ...rest
}: WhatsAppLinkProps) => {
  const url = buildWhatsAppUrl(phone, message);

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);
    if (event.defaultPrevented) return;

    event.preventDefault();

    if (target === "_self") {
      window.location.href = url;
      return;
    }

    const popup = window.open(url, "_blank", "noopener,noreferrer");
    if (!popup) {
      window.location.href = url;
    }
  };

  return (
    <a href={url} target={target} rel={rel} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
};

export default WhatsAppLink;
