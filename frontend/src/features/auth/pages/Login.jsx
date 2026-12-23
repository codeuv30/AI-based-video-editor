import { Link } from "react-router";
import useAuth from "../hooks/useAuth";
import useFormFields from "../hooks/useFormFields";
import Alert from "../components/Alert";
import AuthLayout from "../components/AuthLayout";
import TextField from "../components/TextField";
import PasswordField from "../components/PasswordField";

const Login = () => {
  const { login, errors, success, loading, reset } = useAuth();
  const { values, onChange } = useFormFields({ identifier: "", password: "" });
  const identifierError = errors.identifier || errors.username || errors.email;

  const handleSubmit = async (event) => {
    event.preventDefault();
    reset();
    await login({ emailOrUsername: values.identifier.trim(), password: values.password });
  };

  return (
    <AuthLayout
      pageTitle="Sign in"
      title="Welcome back"
      subtitle="Sign in to pick up where your last cut left off."
      footer={<>Don’t have an account? <Link to="/register">Create one</Link></>}
    >
      <Alert type="error" message={errors.common} />
      <Alert type="success" message={success} />

      <form onSubmit={handleSubmit} className="auth-form">
        <TextField
          id="identifier"
          label="Email or username"
          type="text"
          autoComplete="username"
          value={values.identifier}
          onChange={onChange}
          error={identifierError}
        />
        <PasswordField
          id="password"
          label="Password"
          autoComplete="current-password"
          value={values.password}
          onChange={onChange}
          error={errors.password}
          hint={<Link to="/forgot-password">Forgot password?</Link>}
        />
        <button type="submit" className="btn btn--primary btn--lg" disabled={loading}>
          {loading && <span className="auth-spinner" aria-hidden="true" />}
          {loading ? "Signing in…" : "Sign in"}
        </button>
      </form>
    </AuthLayout>
  );
};

export default Login;