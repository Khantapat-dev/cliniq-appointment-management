const MOCK_ERROR_KEY = "cliniq-mock-error";

export function shouldSimulateError(): boolean {
  return (
    process.env.NODE_ENV === "development" &&
    localStorage.getItem(MOCK_ERROR_KEY) === "true"
  );
}
