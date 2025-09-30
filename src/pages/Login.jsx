import LoginForm from "../components/LoginForm";

export default function Login() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-light">
      <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md border border-gray-200">
        <h1 className="text-3xl font-bold text-center mb-6 text-primary">
          Bienvenido ✨
        </h1>
        <p className="text-center text-gray-600 mb-6">
          Ingresa tu nombre para continuar
        </p>

        {/* Formulario de login */}
        <LoginForm />
      </div>
    </div>
  );
}
