import { afterEach, describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { GoogleFormDisplay } from "../GoogleFormDisplay";
import { isOfflineVerification } from "@/config/offlineVerification";

const formProps = {
  title: "Test nomination form",
  status: "Active" as const,
  formPublicUrl: "https://forms.example.invalid/viewform",
  formEmbedUrl: "https://forms.example.invalid/viewform?embedded=true",
};

afterEach(() => {
  vi.unstubAllEnvs();
});

describe("GoogleFormDisplay offline verification", () => {
  it("keeps the form link but does not embed an external form", () => {
    vi.stubEnv("VITE_OFFLINE_VERIFICATION", "true");

    render(<GoogleFormDisplay {...formProps} />);

    expect(screen.queryByTitle("Test nomination form")).not.toBeInTheDocument();
    expect(screen.getByRole("status")).toHaveTextContent(
      "The external form embed is disabled during isolated verification.",
    );
    expect(screen.getByRole("link", { name: /Open Form in New Tab/i })).toHaveAttribute(
      "href",
      formProps.formPublicUrl,
    );
  });

  it("continues embedding the configured form outside offline verification", () => {
    vi.stubEnv("VITE_OFFLINE_VERIFICATION", "false");

    render(<GoogleFormDisplay {...formProps} />);

    expect(screen.getByTitle("Test nomination form")).toHaveAttribute(
      "src",
      formProps.formEmbedUrl,
    );
  });

  it("ignores the verification flag outside development mode", () => {
    expect(isOfflineVerification(false, "true")).toBe(false);
    expect(isOfflineVerification(true, "false")).toBe(false);
    expect(isOfflineVerification(true, "true")).toBe(true);
  });
});
