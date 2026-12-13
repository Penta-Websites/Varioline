import React, { useState } from "react";
import { Snowflake } from "lucide-react";

interface SafeImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  fallbackTitle?: string;
  fallbackSubtitle?: string;
  containerClassName?: string;
}

export function SafeImage({
  src,
  alt,
  className = "",
  fallbackTitle,
  fallbackSubtitle,
  containerClassName = "",
  ...rest
}: SafeImageProps) {
  const [failed, setFailed] = useState(!src);

  if (failed || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#F4F7FA] text-[#123E66] p-6 text-center select-none ${containerClassName || className}`}
        role="img"
        aria-label={alt || fallbackTitle || "Varioline Intercool equipment"}
      >
        <div className="w-11 h-11 rounded-lg bg-[#DDF3FC] flex items-center justify-center mb-3 text-[#123E66]">
          <Snowflake className="w-5 h-5" strokeWidth={1.75} />
        </div>
        {fallbackTitle && (
          <p className="font-display font-semibold text-sm text-[#071B33]">
            {fallbackTitle}
          </p>
        )}
        <p className="text-xs text-[#202B36]/65 mt-1">
          {fallbackSubtitle || "Official product image pending"}
        </p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt || ""}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
      {...rest}
    />
  );
}
