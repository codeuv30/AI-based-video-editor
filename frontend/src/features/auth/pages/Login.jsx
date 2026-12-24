import { Link } from "react-router";
import useAuth from "../hooks/useAuth";
import useFormFields from "../hooks/useFormFields";
import Alert from "../components/Alert";
import AuthLayout from "../components/AuthLayout";
import TextField from "../components/TextField";
import PasswordField from "../components/PasswordField";
import PageTransition from "../../../shared/components/PageTransition";
import useNavigateWithPageTransition from "../../../shared/components/NavigateWithPageTransition";

const Login = () => {
  const { login, errors, success, loading, reset } = useAuth();
  const { values, onChange } = useFormFields({ identifier: "", password: "" });
  const identifierError = errors.identifier || errors.username || errors.email;
  const navigate = useNavigateWithPageTransition();

  const handleSubmit = async (event) => {
    event.preventDefault();
    reset();
    const created = await login({
      emailOrUsername: values.identifier.trim(),
      password: values.password,
    });

    if (created) {
      clear();
    }
  };

  return (
    <AuthLayout
      pageTitle="Sign in"
      title="Welcome back"
      subtitle="Sign in to pick up where your last cut left off."
      footer={
        <>
          Don’t have an account?{" "}
          <PageTransition
            strips={10}
            stripColor={["#3F7254", "#223128"][Math.floor(Math.random() * 2)]}
            to="/register"
          >
            Create one
          </PageTransition>
        </>
      }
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
          hint={
            <PageTransition
              strips={10}
              stripColor={["#3F7254", "#223128"][Math.floor(Math.random() * 2)]}
              to="/forgot-password"
            >
              Forgot password?
            </PageTransition>
          }
        />
        <button
          type="submit"
          className="btn btn--primary btn--lg"
          disabled={loading}
        >
          {loading && <span className="auth-spinner" aria-hidden="true" />}
          {loading ? "Signing in…" : "Sign in"}
        </button>
      </form>
    </AuthLayout>
  );
};

export default Login;
