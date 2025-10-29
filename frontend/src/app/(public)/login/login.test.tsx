import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import LoginPage from "./page";
import { AuthProvider } from "@/features/auth/hooks/use-auth";
import * as api from "@/features/auth/api";

vi.mock("@/features/auth/api");

function Providers({ children }: { children: React.ReactNode }) {
  return <AuthProvider>{children}</AuthProvider>;
}

describe("LoginPage", () => {
  it("đăng nhập thành công và điều hướng theo role", async () => {
    (api.loginApi as any).mockResolvedValue({
      token: "fake.jwt",
      user: { id: 1, name: "A", email: "a@a.com", role: "student" },
    });

    render(
      <Providers>
        <LoginPage />
      </Providers>
    );

    fireEvent.change(screen.getByLabelText(/email/i), { target: { value: "a@a.com" } });
    fireEvent.change(screen.getByLabelText(/mật khẩu/i), { target: { value: "123456" } });
    fireEvent.click(screen.getByRole("button", { name: /đăng nhập/i }));

    await waitFor(() => {
      expect(localStorage.getItem("auth_token")).toBe("fake.jwt");
      expect(JSON.parse(localStorage.getItem("auth_user") || "{}").role).toBe("student");
    });
  });
});


