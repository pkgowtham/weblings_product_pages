import type { Metadata } from "next";
import DownloadView from "../../views/download";

export const metadata: Metadata = {
  title: "Download Weblings for Desktop",
  description:
    "Download the Weblings Employee or Organization desktop app for Linux, macOS, and Windows.",
  alternates: {
    canonical: "/download",
  },
};

export default function DownloadPage() {
  return <DownloadView />;
}
