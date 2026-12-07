'use client';

import React, { useEffect, useState } from "react";
import SvgNewHero from "@/assets/icons_component/NewHero";
import { useStyles } from "./style";

type AppType = "employee" | "organization";
type PlatformOS = "linux" | "macos" | "windows";

interface AppConfig {
  label: string;
  versionTitle: string;
  modalTitle: string;
  modalSubtitle: string;
  linuxAptCommand: string;
  supports: Array<{ name: string; version: string; description: string }>;
}

const APP_CONFIGS: Record<AppType, AppConfig> = {
  employee: {
    label: "Employee App",
    versionTitle: "Weblings Employee v2.4.0",
    modalTitle: "Employee App supports",
    modalSubtitle: "Feature availability and minimum Employee App versions.",
    linuxAptCommand: "sudo apt install ./weblings-employee.deb",
    supports: [
      {
        name: "Drive",
        version: "v1.14.1",
        description:
          "Access, sync, and manage your workspace files directly from the desktop with granular permission controls.",
      },
      {
        name: "Streamline Ai integration",
        version: "v1.14.1",
        description:
          "Use Scope Defense, semantic search, and AI-assisted sprint workflows right inside your desktop workspace.",
      },
    ],
  },
  organization: {
    label: "Organization App",
    versionTitle: "Weblings Organization v2.4.0",
    modalTitle: "Organization App supports",
    modalSubtitle: "Feature availability and minimum Organization App versions.",
    linuxAptCommand: "sudo apt install ./weblings-organization.deb",
    supports: [
      {
        name: "eOffice HRMS & Admin",
        version: "v1.14.1",
        description:
          "Manage attendance, leave approvals, team provisioning, and organization-wide policies from a dedicated desktop console.",
      },
      {
        name: "Streamline Ai integration",
        version: "v1.14.1",
        description:
          "Monitor sprint health, nightly code checks, and organization-wide analytics with built-in AI insights.",
      },
    ],
  },
};

const OS_META: Record<
  PlatformOS,
  { buttonLabel: string; otherPlatformsText: string }
> = {
  linux: {
    buttonLabel: "Download for Linux (64-bit)",
    otherPlatformsText: "Looking for macOS or Windows?",
  },
  macos: {
    buttonLabel: "Download for macOS",
    otherPlatformsText: "Looking for Linux or Windows?",
  },
  windows: {
    buttonLabel: "Download for Windows (64-bit)",
    otherPlatformsText: "Looking for Linux or macOS?",
  },
};

function detectOS(): PlatformOS {
  if (typeof window === "undefined") return "linux";
  const ua = window.navigator.userAgent.toLowerCase();
  if (ua.includes("mac")) return "macos";
  if (ua.includes("win")) return "windows";
  return "linux";
}

export default function DownloadView() {
  const classes = useStyles();
  const [selectedApp, setSelectedApp] = useState<AppType>("employee");
  const [detectedOS, setDetectedOS] = useState<PlatformOS>("linux");
  const [isTerminalOpen, setIsTerminalOpen] = useState(true);
  const [isSupportsOpen, setIsSupportsOpen] = useState(false);

  useEffect(() => {
    setDetectedOS(detectOS());
  }, []);

  useEffect(() => {
    if (!isSupportsOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsSupportsOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isSupportsOpen]);

  const currentApp = APP_CONFIGS[selectedApp];
  const osMeta = OS_META[detectedOS];

  return (
    <div className={classes.pageRoot}>
      {/* Hero Section with Existing NewHero Background */}
      <section className={classes.heroSection}>
        <div className={classes.heroBgContainer} aria-hidden="true">
          <SvgNewHero preserveAspectRatio="xMidYMin slice" />
        </div>

        <div className={classes.heroInner}>
          <h1 className={classes.heroTitle}>Download Weblings for Desktop</h1>
          <p className={classes.heroSubtitle}>
            Get the native desktop experience for your workflow. Fast, secure,
            and seamlessly integrated with your workspace.
          </p>

          {/* Segmented App Toggle */}
          <div
            className={classes.tabGroup}
            role="tablist"
            aria-label="Application type"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedApp === "employee"}
              onClick={() => setSelectedApp("employee")}
              className={`${classes.tabButton} ${
                selectedApp === "employee"
                  ? classes.tabButtonActive
                  : classes.tabButtonInactive
              }`}
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path
                  d="M12 12C14.7614 12 17 9.76142 17 7C17 4.23858 14.7614 2 12 2C9.23858 2 7 4.23858 7 7C7 9.76142 9.23858 12 12 12Z"
                  fill="currentColor"
                />
                <path
                  d="M12 14C7.58172 14 4 16.6863 4 20V21H20V20C20 16.6863 16.4183 14 12 14Z"
                  fill="currentColor"
                />
              </svg>
              <span>Employee App</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={selectedApp === "organization"}
              onClick={() => setSelectedApp("organization")}
              className={`${classes.tabButton} ${
                selectedApp === "organization"
                  ? classes.tabButtonActive
                  : classes.tabButtonInactive
              }`}
            >
              <svg
                width="17"
                height="17"
                viewBox="0 0 19 19"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path
                  d="M7.91667 2.17725H11.0833C11.5206 2.17725 11.875 2.53169 11.875 2.96891V5.34391C11.875 5.78114 11.5206 6.13558 11.0833 6.13558H7.91667C7.47944 6.13558 7.125 5.78114 7.125 5.34391V2.96891C7.125 2.53169 7.47944 2.17725 7.91667 2.17725Z"
                  strokeWidth="1.34583"
                  strokeLinejoin="round"
                  stroke="currentColor"
                />
                <path
                  d="M2.96745 12.667H6.13411C6.57134 12.667 6.92578 13.0214 6.92578 13.4587V15.8337C6.92578 16.2709 6.57134 16.6253 6.13411 16.6253H2.96745C2.53022 16.6253 2.17578 16.2709 2.17578 15.8337V13.4587C2.17578 13.0214 2.53022 12.667 2.96745 12.667Z"
                  strokeWidth="1.34583"
                  strokeLinejoin="round"
                  stroke="currentColor"
                />
                <path
                  d="M12.862 12.667H16.0286C16.4659 12.667 16.8203 13.0214 16.8203 13.4587V15.8337C16.8203 16.2709 16.4659 16.6253 16.0286 16.6253H12.862C12.4248 16.6253 12.0703 16.2709 12.0703 15.8337V13.4587C12.0703 13.0214 12.4248 12.667 12.862 12.667Z"
                  strokeWidth="1.34583"
                  strokeLinejoin="round"
                  stroke="currentColor"
                />
                <path
                  d="M9.4987 6.3335V9.50016M4.55078 12.6668V9.50016H14.4466V12.6668"
                  strokeWidth="1.34583"
                  strokeLinejoin="round"
                  stroke="currentColor"
                />
              </svg>
              <span>Organization App</span>
            </button>
          </div>

          {/* Recommended Download Card */}
          <div className={classes.recommendedCard}>
            <div className={classes.recommendedBadge}>
              <svg
                width="13"
                height="13"
                viewBox="0 0 16 16"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <circle
                  cx="8"
                  cy="8"
                  r="6.5"
                  stroke="#4D6FA3"
                  strokeWidth="1.25"
                />
                <path
                  d="M5.2 8.2L7 10L10.8 6.2"
                  stroke="#4D6FA3"
                  strokeWidth="1.25"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span>Recommended for your system</span>
            </div>

            <div className={classes.appHeaderRow}>
              <svg
                width="46"
                height="46"
                viewBox="0 0 52 52"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path
                  d="M12 0.5H40C46.3513 0.5 51.5 5.64873 51.5 12V40C51.5 46.3513 46.3513 51.5 40 51.5H12C5.64873 51.5 0.5 46.3513 0.5 40V12C0.5 5.64873 5.64873 0.5 12 0.5Z"
                  fill="#EFF4FF"
                />
                <path
                  d="M12 0.5H40C46.3513 0.5 51.5 5.64873 51.5 12V40C51.5 46.3513 46.3513 51.5 40 51.5H12C5.64873 51.5 0.5 46.3513 0.5 40V12C0.5 5.64873 5.64873 0.5 12 0.5Z"
                  stroke="#D2E1FE"
                />
                <path
                  d="M40 18.1861C40.0876 18.0343 40.0356 17.8404 39.8839 17.7528L38.9226 17.1979C36.0026 15.512 32.2688 16.5124 30.5829 19.4325L25.013 29.0798C23.973 30.881 24.5902 33.1844 26.3916 34.2244C28.1928 35.2643 30.4962 34.6472 31.5362 32.8459L40 18.1861Z"
                  fill="#3395FF"
                />
                <path
                  d="M10.2847 18.1861C10.1972 18.0343 10.2491 17.8404 10.4008 17.7528L11.3621 17.1979C14.2821 15.512 18.0159 16.5124 19.7018 19.4325L25.2717 29.0798C26.3117 30.881 25.6945 33.1844 23.8931 34.2244C22.0919 35.2643 19.7885 34.6472 18.7486 32.8459L10.2847 18.1861Z"
                  fill="#3395FF"
                />
                <path
                  d="M28.0044 23.1534C28.9451 24.3296 29.1229 26.0084 28.3241 27.3911L25.1897 32.8165C25.15 32.8853 25.1084 32.9523 25.065 33.0178C25.0326 32.9672 25.0012 32.9157 24.9709 32.8632L21.8395 27.4361C20.8001 25.6345 21.4179 23.3313 23.2195 22.2919C24.8356 21.3594 26.8553 21.7605 28.0044 23.1534Z"
                  fillRule="evenodd"
                  clipRule="evenodd"
                  fill="#0072C4"
                />
                <rect
                  x="34.5"
                  y="33.5"
                  width="17"
                  height="17"
                  rx="8.5"
                  fill="white"
                />
                <rect
                  x="34.5"
                  y="33.5"
                  width="17"
                  height="17"
                  rx="8.5"
                  stroke="#D2E1FE"
                />
                <path
                  d="M43.0013 41.9998C44.1984 41.9998 45.168 41.0303 45.168 39.8332C45.168 38.6361 44.1984 37.6665 43.0013 37.6665C41.8042 37.6665 40.8346 38.6361 40.8346 39.8332C40.8346 41.0303 41.8042 41.9998 43.0013 41.9998ZM43.0013 43.0832C41.5551 43.0832 38.668 43.809 38.668 45.2498V46.3332H47.3346V45.2498C47.3346 43.809 44.4476 43.0832 43.0013 43.0832Z"
                  fill="#005493"
                />
              </svg>
              <span className={classes.appVersionTitle}>
                {currentApp.versionTitle}
              </span>
            </div>

            <a href="#all-platforms" className={classes.primaryDownloadBtn}>
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path
                  d="M18 15V18H6V15H4V18C4 19.1 4.9 20 6 20H18C19.1 20 20 19.1 20 18V15H18ZM17 11L15.59 9.59L13 12.17V4H11V12.17L8.41 9.59L7 11L12 16L17 11Z"
                  fill="#FFFFFF"
                />
              </svg>
              <span>{osMeta.buttonLabel}</span>
            </a>

            <p className={classes.otherPlatformsText}>
              {osMeta.otherPlatformsText}{" "}
              <a href="#all-platforms" className={classes.otherPlatformsLink}>
                View all platforms &darr;
              </a>
            </p>

            <button
              type="button"
              onClick={() => setIsSupportsOpen(true)}
              className={classes.supportsTriggerBtn}
            >
              Supports
            </button>
          </div>
        </div>
      </section>

      {/* All Supported Platforms Section */}
      <section id="all-platforms" className={classes.platformsSection}>
        <h2 className={classes.platformsHeading}>All Supported Platforms</h2>

        <div className={classes.platformsGrid}>
          {/* Linux Card */}
          <div className={classes.platformCard}>
            <div className={classes.platformCardHeader}>
              <svg
                width="46"
                height="46"
                viewBox="0 0 48 48"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
                style={{ flexShrink: 0 }}
              >
                <path
                  d="M0 12C0 5.37258 5.37258 0 12 0H36C42.6274 0 48 5.37258 48 12V36C48 42.6274 42.6274 48 36 48H12C5.37258 48 0 42.6274 0 36V12Z"
                  fill="#EFF4FF"
                />
                <g clipPath="url(#clip_linux_tile)">
                  <path
                    d="M24.4993 12C19.7693 12 20.9093 16.77 20.8493 18.32C20.7693 19.41 20.5493 20.27 19.7993 21.34C17.9093 23.58 16.4393 26.06 16.7993 28.35C16.2993 28.86 16.1493 29.16 15.9093 29.38C15.7093 29.58 15.4193 29.65 15.1093 29.78C14.1893 30.19 14.0193 30.72 14.1693 31.6C14.2293 32 14.2893 32.33 14.2093 32.57C13.6793 34.03 14.1593 34.38 15.2193 34.65C16.0293 34.85 17.1293 34.79 17.9893 35.25C19.7393 36.12 21.1393 35.98 21.8093 34.77C22.3993 34.77 23.0393 34.5 24.0693 34.43C24.7693 34.37 25.6393 34.7 26.6493 34.63C26.7993 35.39 27.5993 36.09 28.6493 36C29.4193 35.94 30.2393 35.46 30.8993 34.69C31.5293 33.93 32.5893 33.61 33.2793 33.19C34.1893 32.67 34.1193 32.02 33.2093 30.96C33.0393 30.76 32.9593 30.42 32.8693 30.03C32.7793 29.63 32.6693 29.09 32.3793 28.98L32.1893 28.78C32.1193 28.73 32.0593 28.72 31.9993 28.72C32.4293 27.44 32.2593 26.17 31.8293 25.02C31.2993 23.61 30.3693 22.38 29.6493 21.54C28.8593 20.53 28.0793 19.58 28.0893 18.17C28.1193 16.01 28.3293 12.03 24.5493 12.03L24.4993 12ZM22.0993 15.48C22.5593 15.48 22.9993 16.07 22.9993 16.96C22.9993 17.13 23.0193 17.25 22.9693 17.39L22.4793 17.6C22.5693 17.04 22.3393 16.59 22.0493 16.59C21.7493 16.59 21.6393 17.03 21.6593 17.35C21.6693 17.63 21.7293 17.87 21.9493 18.05L21.6493 18.31C21.0093 17.71 20.9193 15.48 22.0993 15.48ZM25.0393 15.4C25.6993 15.4 26.2293 16.08 26.2293 16.89C26.2293 17.32 26.0893 17.76 25.8593 17.98L25.2693 17.73C25.4693 17.51 25.5393 17.33 25.5393 17.09C25.5393 16.54 25.3193 16.22 25.0193 16.22C24.6293 16.22 24.4093 16.67 24.4093 17.09L24.4293 17.38L23.8193 17.18C23.7093 16.38 24.2193 15.4 25.0393 15.4ZM23.4393 17.17C23.8793 17.17 24.2493 17.33 24.6593 17.57C24.9493 17.77 25.1793 17.84 25.7093 18.04C26.4993 18.44 26.4093 19.05 25.1393 19.59C24.5293 19.85 23.9693 20.39 23.3493 20.32C22.8993 20.29 22.7393 20.24 22.5793 20.06C22.3793 19.93 22.2193 19.73 21.9693 19.6C21.1793 19.11 21.1093 18.54 21.4693 18.28C22.2093 17.76 22.6593 17.17 23.4393 17.17ZM26.2393 19.31C26.5993 20.73 27.4393 22.79 27.9793 23.79C28.2693 24.32 28.8393 25.45 29.0793 26.81L29.5993 26.87C30.2493 25.2 29.0493 23.4 28.5093 22.91C28.2893 22.71 28.2793 22.57 28.3893 22.57C28.9793 23.11 29.7493 24.14 30.0393 25.33C30.1693 25.86 30.1993 26.43 30.0593 27C30.7593 27.28 31.7993 27.87 31.4893 28.6H31.2893C31.4393 28.13 31.1093 27.78 30.2293 27.38C29.3093 26.98 28.5793 27.04 28.4593 27.84L28.4393 27.98L28.2293 28.04C27.7993 28.31 27.5693 28.71 27.4393 29.23C27.2993 29.77 27.2693 30.39 27.2293 31.1C27.2093 31.43 27.0593 31.94 26.9093 32.45C25.4093 33.53 23.3293 33.99 21.5593 32.79C21.3793 32.45 21.1493 32.16 20.8793 31.92C21.4193 31.94 21.7293 31.79 21.8093 31.51C22.0193 31.03 21.4393 29.98 19.6793 28.82C19.0493 28.42 18.6893 27.95 18.5293 27.42C18.3593 26.89 18.3893 26.34 18.5093 25.78C18.7593 24.71 19.3893 23.67 19.7893 23.02C19.8893 22.95 19.8293 23.15 19.3793 23.99C18.9793 24.74 18.2393 26.49 19.2593 27.85C19.2493 26.98 19.5193 25.85 19.9093 24.97C20.4693 23.69 21.6493 21.47 21.7393 19.7C22.2893 20.02 22.5593 20.53 23.3093 20.71C24.2393 20.91 24.7993 20.26 25.3793 20.06C25.8393 19.92 26.2093 19.66 26.4193 19.36L26.2393 19.31ZM28.4293 28.27C28.4693 28.87 28.7693 29.52 29.3093 29.65C29.8993 29.78 30.7393 29.32 31.0993 28.88C31.5693 28.86 31.8593 28.87 32.1593 29.14C32.3693 29.34 32.4693 29.67 32.5493 30.02C32.6393 30.42 32.7093 30.8 32.9593 31.09C33.4493 31.61 33.6093 31.99 33.5993 32.23C33.5793 32.49 33.4093 32.62 33.0993 32.83C32.4693 33.23 31.3493 33.54 30.6393 34.4C30.0193 35.13 29.2693 35.54 28.6093 35.59C27.9393 35.64 27.3693 35.39 27.0293 34.69C26.8193 34.29 26.9093 33.67 27.0893 33C27.2693 32.33 27.5193 31.66 27.5493 31.1C27.5893 30.39 27.6293 29.77 27.7493 29.29C27.8693 28.82 28.0593 28.49 28.3893 28.3L28.4293 28.27ZM17.6293 28.32C18.1093 28.32 18.4993 28.6 18.8193 29.09L19.7293 30.75C19.9693 31.28 20.4893 31.81 20.9193 32.38C21.3593 32.98 21.6893 33.51 21.6493 33.95C21.5893 34.7 21.1693 35.1 20.5193 35.25C19.8693 35.38 18.9993 35.25 18.1293 34.78C17.1593 34.25 16.0093 34.31 15.2693 34.18C14.8993 34.11 14.6593 33.98 14.5493 33.78C14.4393 33.58 14.4293 33.18 14.6693 32.54C14.7893 32.21 14.6993 31.79 14.6393 31.42C14.5893 31.02 14.5593 30.71 14.6793 30.48C14.8393 30.15 15.0793 30.08 15.3693 29.95C15.6693 29.81 16.0093 29.75 16.2893 29.48C16.5393 29.21 16.7293 28.88 16.9493 28.64C17.1393 28.44 17.3293 28.31 17.6193 28.31L17.6293 28.32Z"
                    fillRule="evenodd"
                    clipRule="evenodd"
                    fill="#262626"
                  />
                </g>
                <defs>
                  <clipPath id="clip_linux_tile">
                    <rect
                      width="24"
                      height="24"
                      fill="white"
                      transform="translate(12 12)"
                    />
                  </clipPath>
                </defs>
              </svg>
              <div>
                <h3 className={classes.platformTitle}>Linux</h3>
                <p className={classes.platformSubtitle}>
                  Ubuntu, Debian, Fedora &amp; Arch
                </p>
              </div>
            </div>

            <div className={classes.platformButtonsList}>
              <a href="#download-deb" className={classes.platformPrimaryBtn}>
                .deb (64-bit)
              </a>
              <a href="#download-rpm" className={classes.platformSecondaryBtn}>
                .rpm / AppImage
              </a>
              <a
                href="#download-appimage"
                className={classes.platformSecondaryBtn}
              >
                .appImage
              </a>

              <div className={classes.terminalBox}>
                <button
                  type="button"
                  onClick={() => setIsTerminalOpen((prev) => !prev)}
                  className={classes.terminalToggle}
                  aria-expanded={isTerminalOpen}
                >
                  <span className={classes.terminalLabel}>
                    <span className={classes.terminalPrompt}>&gt;_</span>
                    <span>Install via terminal</span>
                  </span>
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 12 12"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                    style={{
                      transform: isTerminalOpen ? "rotate(0deg)" : "rotate(180deg)",
                      transition: "transform 0.15s ease",
                    }}
                  >
                    <path
                      d="M2.5 7.5L6 4L9.5 7.5"
                      stroke="#4B5563"
                      strokeWidth="1.35"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
                {isTerminalOpen && (
                  <div className={classes.terminalCommand}>
                    {currentApp.linuxAptCommand}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* macOS Card */}
          <div className={classes.platformCard}>
            <div className={classes.platformCardHeader}>
              <svg
                width="46"
                height="46"
                viewBox="0 0 48 48"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
                style={{ flexShrink: 0 }}
              >
                <path
                  d="M0 12C0 5.37258 5.37258 0 12 0H36C42.6274 0 48 5.37258 48 12V36C48 42.6274 42.6274 48 36 48H12C5.37258 48 0 42.6274 0 36V12Z"
                  fill="#EFF4FF"
                />
                <g clipPath="url(#clip_macos_tile)">
                  <path
                    d="M24.1536 18.896C23.2056 18.896 21.7386 17.818 20.1936 17.856C18.1536 17.883 16.2836 19.039 15.2326 20.87C13.1156 24.545 14.6866 29.973 16.7516 32.96C17.7646 34.414 18.9596 36.05 20.5436 35.999C22.0636 35.934 22.6336 35.012 24.4786 35.012C26.3096 35.012 26.8286 35.999 28.4386 35.96C30.0756 35.934 31.1146 34.48 32.1146 33.012C33.2706 31.324 33.7506 29.687 33.7766 29.597C33.7376 29.584 30.5946 28.376 30.5566 24.74C30.5306 21.7 33.0366 20.246 33.1536 20.181C31.7246 18.091 29.5306 17.857 28.7636 17.805C26.7636 17.649 25.0886 18.896 24.1536 18.896ZM27.5316 15.83C28.3746 14.818 28.9316 13.403 28.7766 12C27.5696 12.052 26.1146 12.805 25.2446 13.818C24.4646 14.714 23.7906 16.156 23.9716 17.532C25.3096 17.636 26.6866 16.844 27.5306 15.831"
                    fill="#262626"
                  />
                </g>
                <defs>
                  <clipPath id="clip_macos_tile">
                    <rect
                      width="24"
                      height="24"
                      fill="white"
                      transform="translate(12 12)"
                    />
                  </clipPath>
                </defs>
              </svg>
              <div>
                <h3 className={classes.platformTitle}>macOS</h3>
                <p className={classes.platformSubtitle}>
                  macOS 12.0 Monterey or later
                </p>
              </div>
            </div>

            <div className={classes.platformButtonsList}>
              <a href="#download-mac-arm" className={classes.platformPrimaryBtn}>
                Apple Silicon (M1&ndash;M4)
              </a>
              <a
                href="#download-mac-x64"
                className={classes.platformSecondaryBtn}
              >
                Intel Chip (x64)
              </a>
            </div>
          </div>

          {/* Windows Card */}
          <div className={classes.platformCard}>
            <div className={classes.platformCardHeader}>
              <svg
                width="46"
                height="46"
                viewBox="0 0 48 48"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
                style={{ flexShrink: 0 }}
              >
                <path
                  d="M0 12C0 5.37258 5.37258 0 12 0H36C42.6274 0 48 5.37258 48 12V36C48 42.6274 42.6274 48 36 48H12C5.37258 48 0 42.6274 0 36V12Z"
                  fill="#EFF4FF"
                />
                <path
                  d="M13 13H23.25V23.25H13V13ZM24.75 13H35V23.25H24.75V13ZM13 24.75H23.25V35H13V24.75ZM24.75 24.75H35V35H24.75V24.75Z"
                  fill="#0081DD"
                />
              </svg>
              <div>
                <h3 className={classes.platformTitle}>Windows</h3>
                <p className={classes.platformSubtitle}>
                  Windows 10 &amp; 11 (64-bit)
                </p>
              </div>
            </div>

            <div className={classes.platformButtonsList}>
              <a href="#download-win64" className={classes.platformPrimaryBtn}>
                Download for Windows (64-bit)
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Supports Modal */}
      {isSupportsOpen && (
        <div
          className={classes.modalBackdrop}
          role="dialog"
          aria-modal="true"
          aria-labelledby="supports-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setIsSupportsOpen(false);
            }
          }}
        >
          <div className={classes.modalDialog}>
            <div className={classes.modalHeader}>
              <h2 id="supports-modal-title" className={classes.modalTitle}>
                {currentApp.modalTitle}
              </h2>
              <button
                type="button"
                onClick={() => setIsSupportsOpen(false)}
                className={classes.modalCloseBtn}
              >
                Close
              </button>
            </div>

            <p className={classes.modalSubtitle}>{currentApp.modalSubtitle}</p>
            <p className={classes.modalVersion}>
              Current download: {currentApp.versionTitle}
            </p>

            {currentApp.supports.map((item) => (
              <div key={item.name}>
                <div className={classes.featureRowHeader}>
                  <span className={classes.featureRowName}>{item.name}</span>
                  <span className={classes.featureRowVersion}>
                    {item.version}
                  </span>
                </div>
                <p className={classes.featureRowDesc}>{item.description}</p>
              </div>
            ))}

            <div className={classes.modalFooter}>
              <button
                type="button"
                onClick={() => setIsSupportsOpen(false)}
                className={classes.modalDoneBtn}
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
