import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Eye, EyeOff, AlertCircle, CheckCircle2 } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import useAuth from "../hooks/useAuth";
import { setErrors, setSuccessMessage } from "../slice/auth.slice";
import "../stylesheets/LoginStyles.css";

const Login = () => {
  const { login } = useAuth();

  const dispatch = useDispatch();

  const errors = useSelector((state) => state.auth.errors);
  const success = useSelector((state) => state.auth.successMessage);
  const loading = useSelector((state) => state.auth.loading);

  const [formData, setFormData] = useState({
    identifier: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);

  const fieldErrors = errors?.errors ?? errors ?? {};

  const identifierError =
    fieldErrors.identifier || fieldErrors.username || fieldErrors.email;

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    dispatch(setErrors(null));
    dispatch(setSuccessMessage(null));

    await login({ emailOrUsername: formData.identifier.trim(), password: formData.password });
  };

  const renderError = (message) => (
    <AnimatePresence initial={false}>
      {message && (
        <motion.p
          key={message}
          className="login-field-error"
          initial={{ opacity: 0, height: 0, y: -4 }}
          animate={{ opacity: 1, height: "auto", y: 0 }}
          exit={{ opacity: 0, height: 0, y: -4 }}
          transition={{
            duration: 0.2,
            ease: "easeOut",
          }}
        >
          {message}
        </motion.p>
      )}
    </AnimatePresence>
  );

  return (
    <main className="login-page">
      <div className="login-wrapper">
        {/* Brand */}
        <div className="login-brand">
          <div className="login-brand-icon">F</div>
          <span>FRAME</span>
        </div>

        {/* Login Card */}
        <section className="login-card">
          <header className="login-header">
            <h1>Welcome back</h1>
            <p>Continue creating something extraordinary.</p>
          </header>

          {/* Common Error */}
          <AnimatePresence initial={false}>
            {fieldErrors.common && (
              <motion.div
                key="login-error"
                className="login-alert login-alert-error"
                initial={{ opacity: 0, height: 0, y: -8 }}
                animate={{ opacity: 1, height: "auto", y: 0 }}
                exit={{ opacity: 0, height: 0, y: -8 }}
                transition={{ duration: 0.25, ease: "easeInOut" }}
              >
                <AlertCircle size={15} />
                <span>{fieldErrors.common}</span>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Success */}
          <AnimatePresence initial={false}>
            {success && (
              <motion.div
                key="login-success"
                className="login-alert login-alert-success"
                initial={{ opacity: 0, height: 0, y: -8 }}
                animate={{ opacity: 1, height: "auto", y: 0 }}
                exit={{ opacity: 0, height: 0, y: -8 }}
                transition={{ duration: 0.25, ease: "easeInOut" }}
              >
                <CheckCircle2 size={15} />
                <span>{success}</span>
              </motion.div>
            )}
          </AnimatePresence>

          <form onSubmit={handleSubmit} className="login-form">
            {/* Email or Username */}
            <div className="login-field">
              <label htmlFor="identifier">Email or username</label>

              <input
                id="identifier"
                type="text"
                name="identifier"
                placeholder="Enter your email or username"
                value={formData.identifier}
                onChange={handleChange}
                autoComplete="username"
                className={identifierError ? "input-error" : ""}
                required
              />

              {renderError(identifierError)}
            </div>

            {/* Password */}
            <div className="login-field">
              <div className="login-password-label">
                <label htmlFor="password">Password</label>
                <a href="/forgot-password">Forgot password?</a>
              </div>

              <div
                className={`login-password-wrapper ${
                  fieldErrors.password ? "input-error" : ""
                }`}
              >
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={handleChange}
                  autoComplete="current-password"
                  required
                />

                <button
                  type="button"
                  className="login-password-toggle"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>

              {renderError(fieldErrors.password)}
            </div>

            {/* Submit */}
            <button type="submit" className="login-submit" disabled={loading}>
              {loading ? "Signing in..." : "Sign In"}
            </button>
          </form>

          {/* Footer */}
          <div className="login-footer">
            <span>Don't have an account?</span>
            <a href="/register">Create one</a>
          </div>
        </section>

        <p className="login-bottom-text">
          FRAME 2.0 · AI POST-PRODUCTION STUDIO
        </p>
      </div>
    </main>
  );
};

export default Login;
