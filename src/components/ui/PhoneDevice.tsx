import Image from "next/image";

type PhoneDeviceProps = {
  src: string;
  alt: string;
  priority?: boolean;
  sizes?: string;
};

export function PhoneDevice({
  src,
  alt,
  priority = false,
  sizes = "(min-width: 1024px) 280px, (min-width: 640px) 240px, 70vw",
}: PhoneDeviceProps) {
  return (
    <div className="phone-device">
      <div className="phone-device-bezel">
        <span className="phone-device-button phone-device-button-silent" aria-hidden="true" />
        <span className="phone-device-button phone-device-button-vol-up" aria-hidden="true" />
        <span className="phone-device-button phone-device-button-vol-down" aria-hidden="true" />
        <span className="phone-device-button phone-device-button-power" aria-hidden="true" />
        <div className="phone-device-screen">
          <Image
            src={src}
            alt={alt}
            fill
            sizes={sizes}
            className="object-cover object-top"
            priority={priority}
          />
        </div>
      </div>
    </div>
  );
}
