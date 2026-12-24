import { Link, useNavigate } from "react-router";
import useAuth from "../hooks/useAuth";
import useFormFields from "../hooks/useFormFields";
import Alert from "../components/Alert";
import AuthLayout from "../components/AuthLayout";
import TextField from "../components/TextField";
import PasswordField from "../components/PasswordField";
import PageTransition from "../../../shared/components/PageTransition";
import NavigateWithPageTransition from "../../../shared/components/NavigateWithPageTransition";
import useNavigateWithPageTransition from "../../../shared/components/NavigateWithPageTransition";

const MIN_PASSWORD = 8;

const Register = () => {
  const { register, errors, success, loading, reset, setFieldErrors } = useAuth();
  const { values, onChange, clear } = useFormFields({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const navigate = useNavigateWithPageTransition();

  const handleSubmit = async (event) => {
    event.preventDefault();
    reset();

    if (values.password.length < MIN_PASSWORD) {
      setFieldErrors({ password: `Use at least ${MIN_PASSWORD} characters` });
      return;
    }
    if (values.password !== values.confirmPassword) {
      setFieldErrors({ confirmPassword: "Passwords do not match" });
      return;
    }

    const created = await register({
      username: values.username.trim(),
      email: values.email.trim(),
      password: values.password,
    });

    if (created) {
      clear();
    };
  };

  return (
    <AuthLayout
      pageTitle="Create account"
      title="Create your account"
      subtitle="Start turning raw footage into polished videos."
      footer={<>Already have an account? <PageTransition strips={10} stripColor={["#3F7254", "#223128"][(Math.floor(Math.random() * 2))]} to="/login">Sign in</PageTransition></>}
    >
      <Alert type="error" message={errors.common} />
      <Alert type="success" message={success} />

      <form onSubmit={handleSubmit} className="auth-form">
        <TextField id="username" label="Username" autoComplete="username" value={values.username} onChange={onChange} error={errors.username} />
        <TextField id="email" label="Email" type="email" autoComplete="email" value={values.email} onChange={onChange} error={errors.email} />
        <PasswordField
          id="password"
          label="Password"
          autoComplete="new-password"
          value={values.password}
          onChange={onChange}
          error={errors.password}
          note={`At least ${MIN_PASSWORD} characters`}
        />
        <PasswordField
          id="confirmPassword"
          label="Confirm password"
          autoComplete="new-password"
          value={values.confirmPassword}
          onChange={onChange}
          error={errors.confirmPassword}
        />
        <button type="submit" className="btn btn--primary btn--lg" disabled={loading}>
          {loading && <span className="auth-spinner" aria-hidden="true" />}
          {loading ? "Creating account…" : "Create account"}
        </button>
      </form>
    </AuthLayout>
  );
};

export default Register;