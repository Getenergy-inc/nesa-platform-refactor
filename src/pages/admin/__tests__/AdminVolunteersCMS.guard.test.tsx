import React from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";

const { mockUseAuth, mockFrom } = vi.hoisted(() => ({
  mockUseAuth: vi.fn(),
  mockFrom: vi.fn(),
}));

vi.mock("@/contexts/AuthContext", () => ({ useAuth: mockUseAuth }));
vi.mock("@/integrations/supabase/client", () => ({ supabase: { from: mockFrom } }));

import { ProtectedRoute } from "@/components/ProtectedRoute";
import AdminVolunteersCMS from "@/pages/admin/AdminVolunteersCMS";

const nonAdminAuth = {
  user: { id: "synthetic-member" },
  roles: ["member"],
  rolesError: null,
  loading: false,
  hasRole: (role: string) => role === "member",
};

describe("AdminVolunteersCMS authorization", () => {
  beforeEach(() => {
    mockUseAuth.mockReturnValue(nonAdminAuth);
    mockFrom.mockReset();
  });

  it("redirects a signed-in non-admin from /admin/volunteers", () => {
    render(
      <MemoryRouter initialEntries={["/admin/volunteers"]}>
        <Routes>
          <Route
            path="/admin/volunteers"
            element={
              <ProtectedRoute requiredRoles={["admin"]}>
                <AdminVolunteersCMS />
              </ProtectedRoute>
            }
          />
          <Route path="/unauthorized" element={<p>Access denied</p>} />
        </Routes>
      </MemoryRouter>,
    );

    expect(screen.getByText("Access denied")).toBeInTheDocument();
    expect(mockFrom).not.toHaveBeenCalled();
  });

  it("does not fetch volunteer or task data when mounted without an admin role", () => {
    render(
      <MemoryRouter initialEntries={["/admin/volunteers"]}>
        <Routes>
          <Route path="/admin/volunteers" element={<AdminVolunteersCMS />} />
          <Route path="/unauthorized" element={<p>Access denied</p>} />
        </Routes>
      </MemoryRouter>,
    );

    expect(screen.getByText("Access denied")).toBeInTheDocument();
    expect(mockFrom).not.toHaveBeenCalled();
  });
});
