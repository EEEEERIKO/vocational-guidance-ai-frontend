// Tipos para el registro
export interface RegisterFormData {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  confirmPassword: string;
  termsAccepted: boolean;
}

export interface RegisterError {
  field?: keyof RegisterFormData;
  message: string;
}

// Validaciones
export function validateRegisterForm(data: RegisterFormData): RegisterError[] {
  const errors: RegisterError[] = [];

  // Validar nombres
  if (!data.firstName.trim()) {
    errors.push({ field: "firstName", message: "El nombre es requerido" });
  } else if (data.firstName.trim().length < 2) {
    errors.push({ field: "firstName", message: "El nombre debe tener al menos 2 caracteres" });
  }

  // Validar apellidos
  if (!data.lastName.trim()) {
    errors.push({ field: "lastName", message: "El apellido es requerido" });
  } else if (data.lastName.trim().length < 2) {
    errors.push({ field: "lastName", message: "El apellido debe tener al menos 2 caracteres" });
  }

  // Validar email
  if (!data.email.trim()) {
    errors.push({ field: "email", message: "El correo es requerido" });
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    errors.push({ field: "email", message: "El correo no es válido" });
  }

  // Validar contraseña
  if (!data.password) {
    errors.push({ field: "password", message: "La contraseña es requerida" });
  } else if (data.password.length < 8) {
    errors.push({ field: "password", message: "La contraseña debe tener al menos 8 caracteres" });
  }

  // Validar confirmación de contraseña
  if (!data.confirmPassword) {
    errors.push({ field: "confirmPassword", message: "Confirmar contraseña es requerido" });
  } else if (data.password !== data.confirmPassword) {
    errors.push({ field: "confirmPassword", message: "Las contraseñas no coinciden" });
  }

  if (!data.termsAccepted) {
    errors.push({ field: "termsAccepted", message: "Debes aceptar los términos y condiciones" });
  }

  return errors;
}
