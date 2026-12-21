import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Eye, EyeOff, AlertCircle, CheckCircle2 } from "lucide-react";
import useAuth from "../hooks/useAuth";
import "../stylesheets/RegisterStyles.css";
import { setErrors, setSuccessMessage } from "../slice/auth.slice";
import { motion, AnimatePresence } from "motion/react";

const Register = () => {
  const { register } = useAuth();
  const dispatch = useDispatch();

  const errors = useSelector((state) => state.auth.errors);
  const success = useSelector((state) => state.auth.successMessage);
  const loading = useSelector((state) => state.auth.loading);

  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const fieldErrors = errors?.errors ?? errors ?? {};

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

    if (formData.password !== formData.confirmPassword) {
      dispatch(
        setErrors({
          confirmPassword: "Passwords do not match",
        }),
      );
      return;
    }

    await register({
      username: formData.username,
      email: formData.email,
      password: formData.password,
    });
  };

  const renderError = (message) => {
    return (
      <AnimatePresence initial={false}>
        {message && (
          <motion.p
            key={message}
            className="register-field-error"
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
  };

  return (
    <main className="register-page">
      <div className="register-wrapper">
        <div className="register-brand">
          <div className="register-brand-icon">F</div>
          <span>FRAME</span>
        </div>

        <section className="register-card">
          <header className="register-header">
            <h1>Create your account</h1>
            <p>Start turning raw footage into polished videos.</p>
          </header>

          <AnimatePresence initial={false} mode="sync">
            {fieldErrors.common && (
              <motion.div
                key="common-error"
                className="register-alert register-alert-error"
                initial={{ opacity: 0, height: 0, y: -8 }}
                animate={{ opacity: 1, height: "auto", y: 0 }}
                exit={{ opacity: 0, height: 0, y: -8 }}
                transition={{
                  height: { duration: 0.25, ease: "easeInOut" },
                  opacity: { duration: 0.2 },
                  y: { duration: 0.25, ease: "easeOut" },
                }}
                layout
              >
                <AlertCircle size={15} />
                <span>{fieldErrors.common}</span>
              </motion.div>
            )}

            {success && (
              <motion.div
                key="success-message"
                className="register-alert register-alert-success"
                initial={{ opacity: 0, height: 0, y: -8 }}
                animate={{ opacity: 1, height: "auto", y: 0 }}
                exit={{ opacity: 0, height: 0, y: -8 }}
                transition={{
                  height: { duration: 0.25, ease: "easeInOut" },
                  opacity: { duration: 0.2 },
                  y: { duration: 0.25, ease: "easeOut" },
                }}
                layout
              >
                <CheckCircle2 size={15} />
                <span>{success}</span>
              </motion.div>
            )}
          </AnimatePresence>

          <form onSubmit={handleSubmit} className="register-form">
            <div className="register-field">
              <label htmlFor="username">Username</label>

              <input
                id="username"
                type="text"
                name="username"
                placeholder="Enter your username"
                value={formData.username}
                onChange={handleChange}
                autoComplete="username"
                className={fieldErrors.username ? "input-error" : ""}
                required
              />

              {renderError(fieldErrors.username)}
            </div>

            <div className="register-field">
              <label htmlFor="email">Email</label>

              <input
                id="email"
                type="email"
                name="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                autoComplete="email"
                className={fieldErrors.email ? "input-error" : ""}
                required
              />

              {renderError(fieldErrors.email)}
            </div>

            <div className="register-field">
              <label htmlFor="password">Password</label>

              <div
                className={`register-password-wrapper ${
                  fieldErrors.password ? "input-error" : ""
                }`}
              >
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="Minimum 8 characters"
                  value={formData.password}
                  onChange={handleChange}
                  autoComplete="new-password"
                  required
                />

                <button
                  type="button"
                  className="register-password-toggle"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>

              {renderError(fieldErrors.password)}
            </div>

            <div className="register-field">
              <label htmlFor="confirmPassword">Confirm password</label>

              <div
                className={`register-password-wrapper ${
                  fieldErrors.confirmPassword ? "input-error" : ""
                }`}
              >
                <input
                  id="confirmPassword"
                  type={showConfirmPassword ? "text" : "password"}
                  name="confirmPassword"
                  placeholder="Re-enter your password"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  autoComplete="new-password"
                  required
                />

                <button
                  type="button"
                  className="register-password-toggle"
                  onClick={() => setShowConfirmPassword((prev) => !prev)}
                  aria-label="Toggle confirm password visibility"
                >
                  {showConfirmPassword ? (
                    <EyeOff size={17} />
                  ) : (
                    <Eye size={17} />
                  )}
                </button>
              </div>

              {renderError(fieldErrors.confirmPassword)}
            </div>

            <button
              type="submit"
              className="register-submit"
              disabled={loading}
            >
              {loading ? "Creating account..." : "Create Account"}
            </button>
          </form>

          <div className="register-footer">
            <span>Already have an account?</span>
            <a href="/login">Sign in</a>
          </div>
        </section>

        <p className="register-bottom-text">
          FRAME 2.0 · AI POST-PRODUCTION STUDIO
        </p>
      </div>
    </main>
  );
};

export default Register;
