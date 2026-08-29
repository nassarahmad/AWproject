import React from "react";
import { type PrintSizeTier, type PlacementSide, PRINT_SIZE_TIERS } from "@/lib/customPricing";

interface TShirtMockupViewProps {
  colorHex: string;
  side: PlacementSide;
  customType: "none" | "text" | "print" | "both";
  printTier: PrintSizeTier;
  text?: string;
  textColorHex?: string;
  uploadedArtworkUrl?: string | null;
  showGuides?: boolean;
  onFlip?: () => void;
  className?: string;
}

export const TShirtMockupView: React.FC<TShirtMockupViewProps> = ({
  colorHex,
  side,
  customType,
  printTier,
  text,
  textColorHex = "#ffffff",
  uploadedArtworkUrl,
  showGuides = true,
  onFlip,
  className = "",
}) => {
  const isBack = side === "back";
  const isWhiteShirt = colorHex.toLowerCase() === "#f8f9fa" || colorHex.toLowerCase() === "#ffffff";
  const isDarkShirt =
    colorHex.toLowerCase() === "#111111" ||
    colorHex.toLowerCase() === "#0f0f0f" ||
    colorHex.toLowerCase() === "#1b263b" ||
    colorHex.toLowerCase() === "#5b1e28" ||
    colorHex.toLowerCase() === "#283618";

  // Tier sizing & area configurations
  const tierConfig = {
    small: {
      width: "28%",
      maxWidth: "100px",
      minHeight: "45px",
      top: isBack ? "22%" : "24%",
      left: "50%",
      transform: "translateX(-50%)",
      fontSize: "text-xs sm:text-sm font-semibold tracking-wider",
      badge: "صغيرة (حتى 15% · 10×10 سم)",
    },
    medium: {
      width: "52%",
      maxWidth: "190px",
      minHeight: "90px",
      top: isBack ? "26%" : "28%",
      left: "50%",
      transform: "translateX(-50%)",
      fontSize: "text-sm sm:text-base md:text-lg font-bold tracking-wide",
      badge: "متوسطة (15%-40% · 25×25 سم)",
    },
    large: {
      width: "72%",
      maxWidth: "270px",
      minHeight: "150px",
      top: isBack ? "22%" : "24%",
      left: "50%",
      transform: "translateX(-50%)",
      fontSize: "text-base sm:text-xl md:text-2xl font-extrabold uppercase tracking-tight",
      badge: "كبيرة (50%+ · 35×45 سم)",
    },
  }[printTier];

  return (
    <div className={`relative flex flex-col items-center justify-center select-none ${className}`}>
      {/* 3D Flip Container */}
      <div
        className="w-full max-w-[420px] aspect-[1/1.12] relative cursor-pointer group"
        style={{ perspective: "1200px" }}
        onClick={onFlip}
        title={isBack ? "انقر للتدوير إلى الأمام" : "انقر للتدوير إلى الخلف"}
      >
        <div
          className="w-full h-full relative transition-transform duration-700 ease-in-out transform-gpu"
          style={{
            transformStyle: "preserve-3d",
            transform: isBack ? "rotateY(180deg)" : "rotateY(0deg)",
          }}
        >
          {/* ================= FRONT SIDE ================= */}
          <div
            className="absolute inset-0 w-full h-full"
            style={{
              backfaceVisibility: "hidden",
              WebkitBackfaceVisibility: "hidden",
            }}
          >
            <svg
              viewBox="0 0 500 560"
              className="w-full h-full drop-shadow-xl overflow-visible"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                {/* Fabric Texture Shading Linear Gradient */}
                <linearGradient id="frontShading" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop
                    offset="0%"
                    stopColor="#ffffff"
                    stopOpacity={isWhiteShirt ? "0.4" : "0.15"}
                  />
                  <stop offset="35%" stopColor="#000000" stopOpacity="0" />
                  <stop
                    offset="70%"
                    stopColor="#000000"
                    stopOpacity={isDarkShirt ? "0.35" : "0.18"}
                  />
                  <stop
                    offset="100%"
                    stopColor="#000000"
                    stopOpacity={isDarkShirt ? "0.55" : "0.25"}
                  />
                </linearGradient>
                {/* Sleeve Left Shadow */}
                <linearGradient id="sleeveShadowLeft" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#000000" stopOpacity="0.3" />
                  <stop offset="100%" stopColor="#000000" stopOpacity="0" />
                </linearGradient>
                {/* Collar Inner Shadow */}
                <linearGradient id="collarInnerFront" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#000000" stopOpacity="0.45" />
                  <stop offset="100%" stopColor="#000000" stopOpacity="0.1" />
                </linearGradient>
              </defs>

              {/* T-Shirt Body & Sleeves Base Path (Front) */}
              <path
                d="M 175 60 
                   C 195 90, 305 90, 325 60 
                   L 410 105 
                   C 435 120, 445 140, 430 190 
                   L 375 195 
                   L 370 170 
                   L 370 490 
                   C 370 505, 360 515, 345 515 
                   L 155 515 
                   C 140 515, 130 505, 130 490 
                   L 130 170 
                   L 125 195 
                   L 70 190 
                   C 55 140, 65 120, 90 105 
                   Z"
                fill={colorHex}
                stroke={isWhiteShirt ? "#d1d5db" : "rgba(0,0,0,0.3)"}
                strokeWidth="2.5"
                strokeLinejoin="round"
              />

              {/* Fabric Shading Overlay */}
              <path
                d="M 175 60 
                   C 195 90, 305 90, 325 60 
                   L 410 105 
                   C 435 120, 445 140, 430 190 
                   L 375 195 
                   L 370 170 
                   L 370 490 
                   C 370 505, 360 515, 345 515 
                   L 155 515 
                   C 140 515, 130 505, 130 490 
                   L 130 170 
                   L 125 195 
                   L 70 190 
                   C 55 140, 65 120, 90 105 
                   Z"
                fill="url(#frontShading)"
              />

              {/* Inside Back Collar (Visible through front scoop) */}
              <path
                d="M 175 60 C 210 45, 290 45, 325 60 C 305 75, 195 75, 175 60 Z"
                fill="#000000"
                opacity="0.35"
              />

              {/* Front Neckline Ribbed Collar */}
              <path
                d="M 175 60 C 195 95, 305 95, 325 60 C 305 85, 195 85, 175 60 Z"
                fill={colorHex}
                stroke={isWhiteShirt ? "#9ca3af" : "rgba(0,0,0,0.4)"}
                strokeWidth="2"
              />

              {/* Collar Stitching Line */}
              <path
                d="M 180 66 C 198 90, 302 90, 320 66"
                fill="none"
                stroke={isWhiteShirt ? "#9ca3af" : "rgba(255,255,255,0.15)"}
                strokeWidth="1.2"
                strokeDasharray="3 2"
              />

              {/* Shoulder & Armhole Seams */}
              <path
                d="M 130 170 C 145 130, 160 90, 175 60"
                fill="none"
                stroke="rgba(0,0,0,0.15)"
                strokeWidth="1.5"
              />
              <path
                d="M 370 170 C 355 130, 340 90, 325 60"
                fill="none"
                stroke="rgba(0,0,0,0.15)"
                strokeWidth="1.5"
              />

              {/* Sleeve Cuffs Stitching */}
              <path
                d="M 72 186 L 123 191"
                fill="none"
                stroke="rgba(0,0,0,0.2)"
                strokeWidth="1.5"
                strokeDasharray="3 2"
              />
              <path
                d="M 428 186 L 377 191"
                fill="none"
                stroke="rgba(0,0,0,0.2)"
                strokeWidth="1.5"
                strokeDasharray="3 2"
              />

              {/* Bottom Hem Stitching */}
              <path
                d="M 132 505 L 368 505"
                fill="none"
                stroke="rgba(0,0,0,0.2)"
                strokeWidth="1.5"
                strokeDasharray="3 2"
              />

              {/* AimoWear Authenticity Hem Tag */}
              <rect x="135" y="482" width="16" height="22" rx="1" fill="#e85d3a" />
              <text
                x="143"
                y="496"
                fill="#ffffff"
                fontSize="6"
                fontFamily="sans-serif"
                fontWeight="900"
                textAnchor="middle"
              >
                AW
              </text>
            </svg>

            {/* Design & Text Layer on Front */}
            {!isBack && customType !== "none" && (
              <div
                className="absolute flex flex-col items-center justify-center p-2 text-center pointer-events-none transition-all duration-300"
                style={{
                  top: tierConfig.top,
                  left: tierConfig.left,
                  width: tierConfig.width,
                  maxWidth: tierConfig.maxWidth,
                  minHeight: tierConfig.minHeight,
                  transform: tierConfig.transform,
                }}
              >
                {/* Print Graphic / Artwork */}
                {(customType === "print" || customType === "both") && uploadedArtworkUrl && (
                  <img
                    src={uploadedArtworkUrl}
                    alt="Custom Print Artwork"
                    referrerPolicy="no-referrer"
                    className="max-w-full max-h-[140px] object-contain drop-shadow-md rounded-sm"
                  />
                )}

                {/* Custom Text */}
                {(customType === "text" || customType === "both") && text && (
                  <div
                    className={`${tierConfig.fontSize} leading-tight font-mono break-words w-full`}
                    style={{
                      color: textColorHex,
                      textShadow:
                        isWhiteShirt && textColorHex === "#ffffff"
                          ? "0 1px 3px rgba(0,0,0,0.8)"
                          : "0 1px 2px rgba(0,0,0,0.25)",
                    }}
                  >
                    {text}
                  </div>
                )}
              </div>
            )}

            {/* Visual Bounding Guide (Front) */}
            {!isBack && showGuides && customType !== "none" && (
              <div
                className="absolute border border-dashed border-primary/70 bg-primary/5 pointer-events-none rounded transition-all duration-300"
                style={{
                  top: tierConfig.top,
                  left: tierConfig.left,
                  width: tierConfig.width,
                  maxWidth: tierConfig.maxWidth,
                  minHeight: tierConfig.minHeight,
                  transform: tierConfig.transform,
                }}
              >
                <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-primary text-white text-[9px] font-mono px-2 py-0.5 whitespace-nowrap rounded-xs shadow-sm">
                  {tierConfig.badge}
                </div>
              </div>
            )}
          </div>

          {/* ================= BACK SIDE ================= */}
          <div
            className="absolute inset-0 w-full h-full"
            style={{
              backfaceVisibility: "hidden",
              WebkitBackfaceVisibility: "hidden",
              transform: "rotateY(180deg)",
            }}
          >
            <svg
              viewBox="0 0 500 560"
              className="w-full h-full drop-shadow-xl overflow-visible"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <linearGradient id="backShading" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop
                    offset="0%"
                    stopColor="#ffffff"
                    stopOpacity={isWhiteShirt ? "0.35" : "0.12"}
                  />
                  <stop offset="40%" stopColor="#000000" stopOpacity="0" />
                  <stop
                    offset="70%"
                    stopColor="#000000"
                    stopOpacity={isDarkShirt ? "0.35" : "0.2"}
                  />
                  <stop
                    offset="100%"
                    stopColor="#000000"
                    stopOpacity={isDarkShirt ? "0.6" : "0.28"}
                  />
                </linearGradient>
              </defs>

              {/* T-Shirt Body & Sleeves Base Path (Back) */}
              <path
                d="M 175 60 
                   C 210 50, 290 50, 325 60 
                   L 410 105 
                   C 435 120, 445 140, 430 190 
                   L 375 195 
                   L 370 170 
                   L 370 490 
                   C 370 505, 360 515, 345 515 
                   L 155 515 
                   C 140 515, 130 505, 130 490 
                   L 130 170 
                   L 125 195 
                   L 70 190 
                   C 55 140, 65 120, 90 105 
                   Z"
                fill={colorHex}
                stroke={isWhiteShirt ? "#d1d5db" : "rgba(0,0,0,0.3)"}
                strokeWidth="2.5"
                strokeLinejoin="round"
              />

              {/* Shading */}
              <path
                d="M 175 60 
                   C 210 50, 290 50, 325 60 
                   L 410 105 
                   C 435 120, 445 140, 430 190 
                   L 375 195 
                   L 370 170 
                   L 370 490 
                   C 370 505, 360 515, 345 515 
                   L 155 515 
                   C 140 515, 130 505, 130 490 
                   L 130 170 
                   L 125 195 
                   L 70 190 
                   C 55 140, 65 120, 90 105 
                   Z"
                fill="url(#backShading)"
              />

              {/* High Back Ribbed Collar */}
              <path
                d="M 175 60 C 210 48, 290 48, 325 60 C 290 56, 210 56, 175 60 Z"
                fill={colorHex}
                stroke={isWhiteShirt ? "#9ca3af" : "rgba(0,0,0,0.4)"}
                strokeWidth="2"
              />

              {/* Back Yoke / Neck Tape Stitching */}
              <path
                d="M 175 62 C 210 56, 290 56, 325 62"
                fill="none"
                stroke="rgba(0,0,0,0.25)"
                strokeWidth="1.5"
                strokeDasharray="3 2"
              />

              {/* Center Back Subtle Seam line */}
              <path
                d="M 250 65 L 250 510"
                fill="none"
                stroke="rgba(0,0,0,0.06)"
                strokeWidth="1"
                strokeDasharray="4 4"
              />

              {/* Shoulder Seams */}
              <path
                d="M 130 170 C 145 130, 160 90, 175 60"
                fill="none"
                stroke="rgba(0,0,0,0.15)"
                strokeWidth="1.5"
              />
              <path
                d="M 370 170 C 355 130, 340 90, 325 60"
                fill="none"
                stroke="rgba(0,0,0,0.15)"
                strokeWidth="1.5"
              />

              {/* Sleeve Cuffs & Hem */}
              <path
                d="M 72 186 L 123 191"
                fill="none"
                stroke="rgba(0,0,0,0.2)"
                strokeWidth="1.5"
                strokeDasharray="3 2"
              />
              <path
                d="M 428 186 L 377 191"
                fill="none"
                stroke="rgba(0,0,0,0.2)"
                strokeWidth="1.5"
                strokeDasharray="3 2"
              />
              <path
                d="M 132 505 L 368 505"
                fill="none"
                stroke="rgba(0,0,0,0.2)"
                strokeWidth="1.5"
                strokeDasharray="3 2"
              />

              {/* AimoWear Authentic Brand Neck Stamp */}
              <text
                x="250"
                y="95"
                fill={isWhiteShirt ? "#9ca3af" : "rgba(255,255,255,0.25)"}
                fontSize="7"
                fontFamily="monospace"
                fontWeight="bold"
                letterSpacing="2"
                textAnchor="middle"
              >
                AIMOWEAR · ATELIER 2026
              </text>
            </svg>

            {/* Design & Text Layer on Back */}
            {isBack && customType !== "none" && (
              <div
                className="absolute flex flex-col items-center justify-center p-2 text-center pointer-events-none transition-all duration-300"
                style={{
                  top: tierConfig.top,
                  left: tierConfig.left,
                  width: tierConfig.width,
                  maxWidth: tierConfig.maxWidth,
                  minHeight: tierConfig.minHeight,
                  transform: tierConfig.transform,
                }}
              >
                {/* Print Graphic / Artwork */}
                {(customType === "print" || customType === "both") && uploadedArtworkUrl && (
                  <img
                    src={uploadedArtworkUrl}
                    alt="Custom Print Artwork"
                    referrerPolicy="no-referrer"
                    className="max-w-full max-h-[140px] object-contain drop-shadow-md rounded-sm"
                  />
                )}

                {/* Custom Text */}
                {(customType === "text" || customType === "both") && text && (
                  <div
                    className={`${tierConfig.fontSize} leading-tight font-mono break-words w-full`}
                    style={{
                      color: textColorHex,
                      textShadow:
                        isWhiteShirt && textColorHex === "#ffffff"
                          ? "0 1px 3px rgba(0,0,0,0.8)"
                          : "0 1px 2px rgba(0,0,0,0.25)",
                    }}
                  >
                    {text}
                  </div>
                )}
              </div>
            )}

            {/* Visual Bounding Guide (Back) */}
            {isBack && showGuides && customType !== "none" && (
              <div
                className="absolute border border-dashed border-primary/70 bg-primary/5 pointer-events-none rounded transition-all duration-300"
                style={{
                  top: tierConfig.top,
                  left: tierConfig.left,
                  width: tierConfig.width,
                  maxWidth: tierConfig.maxWidth,
                  minHeight: tierConfig.minHeight,
                  transform: tierConfig.transform,
                }}
              >
                <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-primary text-white text-[9px] font-mono px-2 py-0.5 whitespace-nowrap rounded-xs shadow-sm">
                  {tierConfig.badge}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Side Flip Quick Switch Button */}
      <div className="mt-4 flex items-center justify-center gap-3">
        <button
          type="button"
          onClick={onFlip}
          className="inline-flex items-center gap-2 px-4 py-2 bg-surface border border-border hover:border-primary text-xs font-mono tracking-wider transition-all rounded-sm shadow-sm"
        >
          <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
          <span>
            {isBack ? "⟲ تدوير إلى الجهة الأمامية (Front)" : "⟳ تدوير إلى الجهة الخلفية (Back)"}
          </span>
        </button>
      </div>
    </div>
  );
};
