export type TipoDocumento = 'RUT' | 'DNI' | 'Pasaporte' | 'Cédula';

export type GradoCinturon = 
  | 'Cinta Blanca'
  | 'Cinta Amarilla'
  | 'Cinta Naranja'
  | 'Cinta Verde'
  | 'Cinta Azul'
  | 'Cinta Roja'
  | 'Cinta Negra';

export interface RegistrationData {
  id?: number;
  nombreEscuela: string;
  nombreAlumno: string;
  apellidoAlumno: string;
  documento: string;
  tipoDocumento: TipoDocumento;
  correoElectronico: string;
  edad: number;
  peso: number;
  gradoCinturon: GradoCinturon;
  fechaInscripcion: string;
}
