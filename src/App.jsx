import { useEffect, useState } from "react";
import "./App.css";
import { ForgotPasswordModal } from "./components/ForgotPasswordModal";
import { Toast } from "./components/Toast";

function App() {
  const [authMode, setAuthMode] = useState("signin"); // 'signin' | 'signup'
  const [theme, setTheme] = useState("dark");

  // Form State
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(true);

  // Interaction State
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [isForgotModalOpen, setIsForgotModalOpen] = useState(false);
  const [toast, setToast] = useState(null);

  // Apply theme to document
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  const showToast = (title, message, type = "info", duration = 4000) => {
    setToast({ title, message, type, duration });
  };

  // Calculate password strength
  const getPasswordStrength = (pass) => {
    if (!pass) return { score: 0, label: "", class: "" };
    let score = 0;
    if (pass.length >= 8) score += 1;
    if (/[A-Z]/.test(pass)) score += 1;
    if (/[0-9]/.test(pass)) score += 1;
    if (/[^A-Za-z0-9]/.test(pass)) score += 1;

    if (score <= 1) return { score: 1, label: "Weak", class: "weak" };
    if (score <= 3) return { score: 2, label: "Medium", class: "medium" };
    return { score: 4, label: "Strong", class: "strong" };
  };

  const passwordStrength = getPasswordStrength(password);

  // Validate form
  const validate = () => {
    const newErrors = {};

    if (authMode === "signup" && !name.trim()) {
      newErrors.name = "Full name is required";
    }

    if (!email) {
      newErrors.email = "Email address is required";
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = "Please enter a valid email address";
    }

    if (!password) {
      newErrors.password = "Password is required";
    } else if (password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    if (authMode === "signup" && password !== confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle Form Submit
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsLoading(true);

    // Simulate network authentication request
    setTimeout(() => {
      setIsLoading(false);
      if (authMode === "signin") {
        showToast(
          "Signed in successfully!",
          `Welcome back, ${email.split("@")[0]}! Redirecting to your dashboard...`,
          "success",
        );
      } else {
        showToast(
          "Account created!",
          `Welcome aboard, ${name || "User"}! Please check ${email} for confirmation.`,
          "success",
        );
      }
    }, 1500);
  };

  // Handle Social Login Click
  const handleSocialLogin = (providerName) => {
    showToast(
      `Connecting to ${providerName}...`,
      `Simulating single sign-on authentication via ${providerName}.`,
      "info",
      3000,
    );
  };

  // Quick-fill demo account credentials
  const handleDemoFill = () => {
    setEmail("alex.smith@example.com");
    setPassword("SuperSecure123!");
    setErrors({});
    showToast(
      "Demo Credentials Filled",
      "Ready to sign in with test credentials.",
      "info",
      2500,
    );
  };

  return (
    <div className="auth-page-wrapper">
      {/* Dynamic Ambient Glow Mesh */}
      Test Page
      {/* Interactive Forgot Password Modal */}
      <ForgotPasswordModal
        isOpen={isForgotModalOpen}
        onClose={() => setIsForgotModalOpen(false)}
        defaultEmail={email}
        onSent={(resetEmail) => {
          showToast(
            "Reset link sent",
            `Check inbox at ${resetEmail} for recovery link.`,
            "success",
            5000,
          );
        }}
      />
      {/* Toast Notifications */}
      <Toast toast={toast} onDismiss={() => setToast(null)} />
    </div>
  );
}

export default App;
