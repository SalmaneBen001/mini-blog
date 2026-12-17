export default function ErrorMessage({ error }) {
  return (
    <p role="alert" className="error-message">
      {error}
    </p>
  );
}
