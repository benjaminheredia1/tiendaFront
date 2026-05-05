import { useAuthLogin } from "@/stores/auth";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

const LoginSchema = z.object({
  email: z.string().email("Ingresa un email válido"),
  password: z.string().min(4, "La contraseña debe tener al menos 4 caracteres"),
});

type LoginForm = z.infer<typeof LoginSchema>;

export default function LoginPage() {
  const mutation = useAuthLogin();
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginForm>({ resolver: zodResolver(LoginSchema) });

  function onSubmit(data: LoginForm) {
    mutation.mutate(data, {
      onSuccess: () => navigate("/productos"),
    });
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="w-full max-w-md bg-white rounded-xl shadow-md p-8">
        <h1 className="text-2xl font-bold mb-6 text-center">Iniciar sesión</h1>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="space-y-1">
            <label className="block text-sm font-medium" htmlFor="email">
              Email
            </label>
            <Input id="email" type="email" {...register("email")} placeholder="correo@ejemplo.com" />
            {errors.email && (
              <p className="text-red-500 text-xs">{errors.email.message}</p>
            )}
          </div>
          <div className="space-y-1">
            <label className="block text-sm font-medium" htmlFor="password">
              Contraseña
            </label>
            <Input id="password" type="password" {...register("password")} placeholder="••••••••" />
            {errors.password && (
              <p className="text-red-500 text-xs">{errors.password.message}</p>
            )}
          </div>
          {mutation.isError && (
            <p className="text-red-500 text-sm text-center">
              Credenciales incorrectas. Intenta de nuevo.
            </p>
          )}
          <Button type="submit" className="w-full" disabled={mutation.isPending}>
            {mutation.isPending ? "Ingresando..." : "Ingresar"}
          </Button>
        </form>
      </div>
    </div>
  );
}
