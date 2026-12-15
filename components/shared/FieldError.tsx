interface FieldErrorProps {
  message?: string;
  id?: string;
}

export default function FieldError({ message, id }: FieldErrorProps) {
  if (!message) return null;

  return (
    <p id={id} role="alert" className="text-xs font-medium text-destructive">
      {message}
    </p>
  );
}
